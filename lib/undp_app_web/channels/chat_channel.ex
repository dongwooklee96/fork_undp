defmodule UndpAppWeb.ChatChannel do
  use UndpAppWeb, :channel

  alias UndpApp.LlmContext

  @impl true
  def join("chat:" <> chat_id, _payload, socket) do
    # Analytics 채팅의 경우 특별한 처리
    if chat_id == "analytics" do
      send(self(), :after_join_analytics)
    end

    {:ok, socket}
  end

  @impl true
  def handle_info(:after_join_analytics, socket) do
    push(socket, "system_message", %{
      content: "Analytics AI 채팅에 연결되었습니다. 분석 결과에 대해 질문해보세요.",
      timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
    })

    {:noreply, socket}
  end

  @impl true
  def handle_in(
        "send_analytics_message",
        %{"message" => message, "analysis_context" => context},
        socket
      ) do
    # 즉시 사용자 메시지 브로드캐스트
    broadcast(socket, "new_message", %{
      role: "user",
      content: message,
      timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
    })

    # LLM 응답을 비동기로 처리
    Task.start(fn ->
      llm = LlmContext.create_anthropic_llm()

      # 분석 컨텍스트를 포함한 메시지 생성
      contextual_message = """
      분석 결과 컨텍스트:
      - 총 분석 프로젝트: #{context["total_projects"]}개
      - 고위험 프로젝트: #{context["high_risk_projects"]}개
      - 중위험 프로젝트: #{context["medium_risk_projects"]}개
      - 분석 신뢰도: #{Float.round((context["analysis_confidence"] || 0) * 100, 1)}%
      - 주요 인사이트: #{Enum.join(context["key_insights"] || [], ", ")}
      - 국가별 위험도: #{context["country_risk_data"] |> Enum.map(fn country -> "#{country["country"]}(#{country["risk_score"]})" end) |> Enum.join(", ")}

      사용자 질문: #{message}

      위 분석 결과를 바탕으로 사용자의 질문에 대해 구체적이고 유용한 답변을 제공해주세요. 가능하면 수치와 데이터를 활용하여 설명해주세요.
      """

      # 스트리밍 콜백 함수 정의
      callback_fn = fn
        {:content, text} ->
          # 스트리밍 청크를 실시간으로 전송
          broadcast(socket, "stream_chunk", %{
            text: text,
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })

        other ->
          broadcast(socket, "stream_event", %{
            event: inspect(other),
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })
      end

      case LlmContext.stream_message(llm, contextual_message, callback_fn) do
        {:ok, full_response} ->
          # 스트리밍 완료 후 전체 응답 전송
          broadcast(socket, "message_complete", %{
            role: "assistant",
            content: full_response,
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })

        {:error, reason} ->
          broadcast(socket, "error", %{
            message: "AI 응답 생성 중 오류가 발생했습니다.",
            error: inspect(reason),
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })
      end
    end)

    {:noreply, socket}
  end

  @impl true
  def handle_in("send_message", %{"message" => message}, socket) do
    # 즉시 사용자 메시지 브로드캐스트
    broadcast(socket, "new_message", %{
      role: "user",
      content: message,
      timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
    })

    # LLM 응답을 비동기로 처리
    Task.start(fn ->
      llm = LlmContext.create_anthropic_llm()

      # 스트리밍 콜백 함수 정의
      callback_fn = fn
        {:content, text} ->
          # 스트리밍 청크를 실시간으로 전송
          broadcast(socket, "stream_chunk", %{
            text: text,
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })

        other ->
          broadcast(socket, "stream_event", %{
            event: inspect(other),
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })
      end

      IO.puts("=== LLM 스트리밍 시작 ===")

      case LlmContext.stream_message(llm, message, callback_fn) do
        {:ok, full_response} ->
          IO.puts("=== LLM 스트리밍 완료, 전체 응답: #{String.slice(full_response, 0, 100)}... ===")
          # 스트리밍 완료 후 전체 응답 전송
          broadcast(socket, "message_complete", %{
            role: "assistant",
            content: full_response,
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })

        {:error, reason} ->
          IO.puts("=== LLM 에러: #{inspect(reason)} ===")

          broadcast(socket, "error", %{
            message: "AI 응답 생성 중 오류가 발생했습니다.",
            error: inspect(reason),
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })
      end
    end)

    {:noreply, socket}
  end

  @impl true
  def handle_in("send_conversation", %{"messages" => messages}, socket) do
    # 대화 형태의 메시지 처리
    Task.start(fn ->
      llm = LlmContext.create_anthropic_llm()

      callback_fn = fn
        {:content, text} ->
          broadcast(socket, "stream_chunk", %{
            text: text,
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })

        other ->
          broadcast(socket, "stream_event", %{
            event: inspect(other),
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })
      end

      case LlmContext.send_conversation(llm, messages) do
        {:ok, response} ->
          # 대화형 응답의 경우 스트리밍 없이 전체 응답 전송
          broadcast(socket, "conversation_response", %{
            role: "assistant",
            content: response,
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })

        {:error, reason} ->
          broadcast(socket, "error", %{
            message: "AI 응답 생성 중 오류가 발생했습니다.",
            error: inspect(reason),
            timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
          })
      end
    end)

    {:noreply, socket}
  end

  @impl true
  def handle_in("typing", _payload, socket) do
    # 타이핑 인디케이터
    IO.puts("=== 타이핑 시작 이벤트 수신됨 ===")

    broadcast(socket, "user_typing", %{
      timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
    })

    IO.puts("=== user_typing 브로드캐스트 완료 ===")
    {:noreply, socket}
  end

  @impl true
  def handle_in("stop_typing", _payload, socket) do
    IO.puts("=== 타이핑 중지 이벤트 수신됨 ===")

    broadcast(socket, "user_stopped_typing", %{
      timestamp: DateTime.utc_now() |> DateTime.to_iso8601()
    })

    IO.puts("=== user_stopped_typing 브로드캐스트 완료 ===")
    {:noreply, socket}
  end
end
