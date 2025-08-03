defmodule UndpAppWeb.ProjectChannel do
  use UndpAppWeb, :channel

  @impl true
  def join("project:" <> project_id, _payload, socket) do
    # 프로젝트별 채널 (전체 학습 상태 동기화용)
    socket = assign(socket, :project_id, project_id)
    {:ok, socket}
  end

  @impl true
  def handle_in("subscribe", %{"project_id" => project_id}, socket) do
    # 특정 프로젝트 구독
    {:reply, {:ok, %{subscribed: project_id}}, socket}
  end

  @impl true
  def handle_in("ping", payload, socket) do
    {:reply, {:ok, payload}, socket}
  end

  # 프로젝트별 학습 시작 브로드캐스트
  def broadcast_training_started(project_id, training_data) do
    UndpAppWeb.Endpoint.broadcast("project:#{project_id}", "training_started", training_data)
  end

  # 프로젝트별 학습 완료 브로드캐스트
  def broadcast_training_completed(project_id, training_data) do
    UndpAppWeb.Endpoint.broadcast("project:#{project_id}", "training_completed", training_data)
  end

  # 프로젝트별 학습 상태 변경 브로드캐스트 
  def broadcast_training_status_change(project_id, status_data) do
    UndpAppWeb.Endpoint.broadcast("project:#{project_id}", "training_status_change", status_data)
  end

  # 프로젝트별 일반적인 상태 업데이트 브로드캐스트
  def broadcast_project_update(project_id, update_data) do
    UndpAppWeb.Endpoint.broadcast("project:#{project_id}", "project_update", update_data)
  end
end
