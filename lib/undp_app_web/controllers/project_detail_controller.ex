defmodule UndpAppWeb.ProjectDetailController do
  use UndpAppWeb, :controller

  alias UndpApp.TrainingResults

  def index(conn, %{"id" => project_id}) do
    project_id_int = String.to_integer(project_id)

    # 데이터베이스에서 학습 결과 조회
    running_jobs =
      TrainingResults.list_running_training_results()
      |> Enum.filter(&(&1.project_id == project_id_int))
      |> Enum.map(&format_training_result_for_frontend/1)

    completed_jobs =
      TrainingResults.list_completed_training_results()
      |> Enum.filter(&(&1.project_id == project_id_int))
      |> Enum.map(&format_training_result_for_frontend/1)

    conn
    |> assign(:page_title, "프로젝트 상세 - #{project_id}")
    |> assign_prop(:project_id, project_id)
    |> assign_prop(:runningJobs, running_jobs)
    |> assign_prop(:completedJobs, completed_jobs)
    |> render_inertia("ProjectDetailPage")
  end

  # 데이터베이스 결과를 프론트엔드 형식으로 변환
  defp format_training_result_for_frontend(training_result) do
    %{
      id: training_result.id,
      task_id: training_result.task_id,
      taskId: training_result.task_id,
      model: training_result.model_name,
      target_column: training_result.target_column,
      selected_columns: training_result.selected_columns,
      status: training_result.status,
      progress: if(training_result.status == "completed", do: 100.0, else: 0.0),
      current_epoch: training_result.total_epochs || 0,
      total_epochs: training_result.total_epochs || 50,
      current_metrics: %{
        accuracy: training_result.final_accuracy || 0.0,
        loss: training_result.final_loss || 0.0,
        val_accuracy: training_result.val_accuracy || 0.0,
        val_loss: training_result.val_loss || 0.0
      },
      elapsed_time: training_result.training_duration || 0,
      started_at: training_result.started_at,
      completed_at: training_result.completed_at,
      inserted_at: training_result.inserted_at
    }
  end

  def start_training(conn, %{"id" => project_id} = params) do
    # POST 요청에서 JSON 데이터 파싱
    %{
      "task_id" => task_id,
      "model" => model,
      "target_column" => target_column,
      "selected_columns" => selected_columns,
      "training_config" => training_config
    } = params

    IO.puts("🚀 학습 시작 요청 받음:")
    IO.puts("  - Project ID: #{project_id}")
    IO.puts("  - Task ID: #{task_id}")
    IO.puts("  - Model: #{model}")
    IO.puts("  - Target Column: #{target_column}")

    # Oban 작업 큐에 모델 학습 작업 추가
    with {:ok, job} <-
           %{
             task_id: task_id,
             project_id: String.to_integer(project_id),
             model: model,
             target_column: target_column,
             selected_columns: selected_columns,
             training_config: training_config
           }
           |> UndpApp.Workers.MlTrainingWorker.new()
           |> Oban.insert() do
      IO.puts("✅ Oban 작업이 큐에 추가됨: Job ID #{job.id}")

      conn
      |> redirect(to: ~p"/projects/#{project_id}/detail")
    else
      {:error, errors} ->
        conn
        |> assign_errors(errors)
        |> render_inertia("ProjectDetailPage")
    end
  end
end
