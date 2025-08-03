defmodule UndpAppWeb.MlTrainingChannel do
  use UndpAppWeb, :channel

  @impl true
  def join("ml_training:" <> task_id, _payload, socket) do
    # 태스크 ID 검증 (필요시)
    socket = assign(socket, :task_id, task_id)
    {:ok, socket}
  end

  @impl true
  def handle_in("subscribe", %{"task_id" => task_id}, socket) do
    # 특정 태스크 구독
    {:reply, {:ok, %{subscribed: task_id}}, socket}
  end

  @impl true
  def handle_in("ping", payload, socket) do
    {:reply, {:ok, payload}, socket}
  end

  # 진행률 업데이트 브로드캐스트 (Worker에서 호출)
  def broadcast_progress(task_id, progress_data) do
    UndpAppWeb.Endpoint.broadcast("ml_training:#{task_id}", "progress_update", progress_data)
  end

  # 학습 완료 브로드캐스트 (별칭)
  def broadcast_training_completed(task_id, result_data) do
    UndpAppWeb.Endpoint.broadcast("ml_training:#{task_id}", "training_completed", result_data)
  end

  # 학습 실패 브로드캐스트
  def broadcast_error(task_id, error_data) do
    UndpAppWeb.Endpoint.broadcast("ml_training:#{task_id}", "training_error", error_data)
  end
end
