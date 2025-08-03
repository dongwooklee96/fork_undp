defmodule UndpApp.LlmContext do
  @moduledoc """
  LLM을 사용하기 위한 간단한 컨텍스트 모듈
  """

  alias LangChain.Message
  alias LangChain.Chains.LLMChain
  alias LangChain.ChatModels.ChatAnthropic
  alias LangChain.Utils.ChainResult

  @doc """
  Anthropic LLM을 초기화합니다.
  """
  def create_anthropic_llm(model \\ "claude-3-haiku-20240307") do
    ChatAnthropic.new!(%{
      model: model,
      api_key: Application.fetch_env!(:langchain, :anthropic_key)
    })
  end

  @doc """
  단순한 텍스트 메시지를 보내고 응답을 받습니다.
  """
  def send_message(llm, content) do
    try do
      {:ok, chain} =
        LLMChain.new!(%{llm: llm})
        |> LLMChain.add_message(Message.new_user!(content))
        |> LLMChain.run()

      response = ChainResult.to_string!(chain)
      {:ok, response}
    rescue
      error -> {:error, error}
    end
  end

  @doc """
  여러 메시지를 포함한 대화를 진행합니다.
  """
  def send_conversation(llm, messages) when is_list(messages) do
    try do
      formatted_messages =
        messages
        |> Enum.map(fn
          %{role: "user", content: content} -> Message.new_user!(content)
          %{role: "assistant", content: content} -> Message.new_assistant!(content)
          %{role: "system", content: content} -> Message.new_system!(content)
          content when is_binary(content) -> Message.new_user!(content)
        end)

      chain = LLMChain.new!(%{llm: llm})

      {:ok, updated_chain} =
        formatted_messages
        |> Enum.reduce(chain, fn message, acc_chain ->
          LLMChain.add_message(acc_chain, message)
        end)
        |> LLMChain.run()

      response = ChainResult.to_string!(updated_chain)
      {:ok, response}
    rescue
      error -> {:error, error}
    end
  end

  @doc """
  스트리밍으로 응답을 받습니다.
  """
  def stream_message(llm, content, callback_fn \\ nil) do
    try do
      stream_llm = %{llm | stream: true}

      {:ok, chain} =
        LLMChain.new!(%{
          llm: stream_llm,
          verbose: callback_fn != nil
        })
        |> LLMChain.add_message(Message.new_user!(content))
        |> LLMChain.run()

      response = ChainResult.to_string!(chain)
      if callback_fn, do: callback_fn.({:content, response})
      {:ok, response}
    rescue
      error -> {:error, error}
    end
  end
end
