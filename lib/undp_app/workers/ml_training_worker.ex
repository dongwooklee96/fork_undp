defmodule UndpApp.Workers.MlTrainingWorker do
  @moduledoc """
  머신러닝 모델 학습을 처리하는 Oban Worker
  """

  use Oban.Worker, queue: :ml_training, max_attempts: 3, unique: [fields: [:args], period: 60]

  require Logger

  @total_epochs 50
  @epoch_delay 500

  @impl Oban.Worker
  def perform(%Oban.Job{args: args}) do
    %{
      "task_id" => task_id,
      "project_id" => project_id,
      "model" => model,
      "target_column" => target_column,
      "selected_columns" => selected_columns,
      "training_config" => training_config
    } = args

    simulate_training(
      task_id,
      project_id,
      model,
      target_column,
      selected_columns,
      training_config
    )

    :ok
  end

  defp simulate_training(
         task_id,
         project_id,
         model,
         target_column,
         selected_columns,
         training_config
       ) do
    start_time = System.system_time(:millisecond)

    # 학습 시작 시 데이터베이스에 running 상태로 저장
    create_running_training_record(
      task_id,
      project_id,
      model,
      target_column,
      selected_columns,
      training_config,
      start_time
    )

    Logger.info("🔥 학습 시작 - Task ID: #{task_id}, Project ID: #{project_id}")
    broadcast_training_start(task_id)

    broadcast_project_training_started(
      project_id,
      task_id,
      model,
      target_column,
      selected_columns
    )

    final_metrics = run_training_epochs(task_id, start_time)

    total_elapsed_time = System.system_time(:millisecond) - start_time

    log_training_completion(task_id, final_metrics)

    broadcast_training_completion(
      task_id,
      model,
      target_column,
      selected_columns,
      final_metrics,
      total_elapsed_time
    )

    broadcast_project_training_completed(
      project_id,
      task_id,
      model,
      target_column,
      selected_columns,
      final_metrics,
      total_elapsed_time
    )

    save_training_result(
      task_id,
      project_id,
      model,
      target_column,
      selected_columns,
      training_config,
      final_metrics.accuracy,
      final_metrics.loss,
      final_metrics.val_accuracy,
      final_metrics.val_loss,
      total_elapsed_time,
      @total_epochs,
      start_time
    )
  end

  defp broadcast_training_start(task_id) do
    Logger.info("🔄 브로드캐스트 시도: ml_training:#{task_id}")

    UndpAppWeb.MlTrainingChannel.broadcast_progress(task_id, %{
      status: "started",
      progress: 0,
      epoch: 0,
      total_epochs: @total_epochs,
      message: "학습을 시작합니다...",
      timestamp: DateTime.utc_now()
    })
  end

  defp broadcast_project_training_started(
         project_id,
         task_id,
         model,
         target_column,
         selected_columns
       ) do
    Logger.info("📡 프로젝트 #{project_id}에 학습 시작 브로드캐스트")

    UndpAppWeb.ProjectChannel.broadcast_training_started(project_id, %{
      task_id: task_id,
      model: model,
      target_column: target_column,
      selected_columns: selected_columns,
      status: "started",
      timestamp: DateTime.utc_now()
    })
  end

  defp broadcast_project_training_completed(
         project_id,
         task_id,
         model,
         target_column,
         selected_columns,
         final_metrics,
         total_elapsed_time
       ) do
    Logger.info("📡 프로젝트 #{project_id}에 학습 완료 브로드캐스트")

    UndpAppWeb.ProjectChannel.broadcast_training_completed(project_id, %{
      task_id: task_id,
      model: model,
      target_column: target_column,
      selected_columns: selected_columns,
      final_metrics: %{
        accuracy: final_metrics.accuracy,
        loss: final_metrics.loss,
        val_accuracy: final_metrics.val_accuracy,
        val_loss: final_metrics.val_loss
      },
      total_elapsed_time: total_elapsed_time,
      total_epochs: @total_epochs,
      status: "completed",
      timestamp: DateTime.utc_now()
    })
  end

  defp run_training_epochs(task_id, start_time) do
    for epoch <- 1..@total_epochs do
      progress = epoch / @total_epochs * 100
      metrics = generate_epoch_metrics(progress)

      elapsed_time = System.system_time(:millisecond) - start_time
      remaining_time = calculate_remaining_time(elapsed_time, progress)

      log_epoch_progress(epoch, metrics)
      broadcast_epoch_progress(task_id, epoch, progress, metrics, elapsed_time, remaining_time)

      Process.sleep(@epoch_delay)
    end

    generate_final_metrics()
  end

  defp generate_epoch_metrics(progress) do
    accuracy = 0.7 + progress / 100 * 0.25 + :rand.uniform() * 0.05
    loss = 0.5 - progress / 100 * 0.4 + :rand.uniform() * 0.1
    val_accuracy = accuracy - 0.05 + :rand.uniform() * 0.03
    val_loss = loss + 0.1 + :rand.uniform() * 0.05

    %{
      accuracy: accuracy,
      loss: loss,
      val_accuracy: val_accuracy,
      val_loss: val_loss
    }
  end

  defp generate_final_metrics do
    %{
      accuracy: 0.94 + :rand.uniform() * 0.05,
      loss: 0.1 + :rand.uniform() * 0.1,
      val_accuracy: 0.91 + :rand.uniform() * 0.04,
      val_loss: 0.15 + :rand.uniform() * 0.1
    }
  end

  defp calculate_remaining_time(elapsed_time, progress) when progress > 0 do
    estimated_total_time = elapsed_time / progress * 100
    max(0, estimated_total_time - elapsed_time)
  end

  defp calculate_remaining_time(_, _), do: 0

  defp log_epoch_progress(epoch, metrics) do
    Logger.info(
      "Epoch #{epoch}/#{@total_epochs} - 정확도: #{Float.round(metrics.accuracy, 4)} - 손실: #{Float.round(metrics.loss, 4)}"
    )
  end

  defp log_training_completion(task_id, final_metrics) do
    Logger.info("모델 학습 완료 - Task ID: #{task_id}")
    Logger.info("최종 정확도: #{Float.round(final_metrics.accuracy, 4)}")
    Logger.info("최종 손실: #{Float.round(final_metrics.loss, 4)}")
  end

  defp broadcast_epoch_progress(task_id, epoch, progress, metrics, elapsed_time, remaining_time) do
    UndpAppWeb.MlTrainingChannel.broadcast_progress(task_id, %{
      status: "training",
      progress: Float.round(progress, 1),
      epoch: epoch,
      total_epochs: @total_epochs,
      metrics: %{
        accuracy: Float.round(metrics.accuracy, 4),
        loss: Float.round(metrics.loss, 4),
        val_accuracy: Float.round(metrics.val_accuracy, 4),
        val_loss: Float.round(metrics.val_loss, 4)
      },
      elapsed_time: elapsed_time,
      estimated_remaining_time: round(remaining_time),
      message:
        "Epoch #{epoch}/#{@total_epochs} - 정확도: #{Float.round(metrics.accuracy * 100, 1)}%",
      timestamp: DateTime.utc_now()
    })
  end

  defp broadcast_training_completion(
         task_id,
         model,
         target_column,
         selected_columns,
         final_metrics,
         total_elapsed_time
       ) do
    UndpAppWeb.MlTrainingChannel.broadcast_training_completed(task_id, %{
      task_id: task_id,
      model: model,
      target_column: target_column,
      selected_columns: selected_columns,
      final_metrics: %{
        accuracy: final_metrics.accuracy,
        loss: final_metrics.loss,
        val_accuracy: final_metrics.val_accuracy,
        val_loss: final_metrics.val_loss
      },
      total_elapsed_time: total_elapsed_time,
      total_epochs: @total_epochs,
      message: "모델 학습이 완료되었습니다."
    })
  end

  defp save_training_result(
         task_id,
         project_id,
         model_name,
         target_column,
         selected_columns,
         training_config,
         final_accuracy,
         final_loss,
         val_accuracy,
         val_loss,
         training_duration,
         total_epochs,
         start_time
       ) do
    started_at = DateTime.from_unix!(start_time, :millisecond)
    completed_at = DateTime.utc_now()

    # 데이터베이스에 학습 결과 저장
    training_result_attrs = %{
      task_id: task_id,
      project_id: project_id,
      model_name: model_name,
      target_column: target_column,
      selected_columns: selected_columns,
      training_config: training_config,
      final_accuracy: final_accuracy,
      final_loss: final_loss,
      val_accuracy: val_accuracy,
      val_loss: val_loss,
      training_duration: training_duration,
      total_epochs: total_epochs,
      started_at: started_at,
      completed_at: completed_at,
      status: "completed",
      notes: "모델 학습이 성공적으로 완료되었습니다."
    }

    # 기존 running 레코드를 completed로 업데이트
    case UndpApp.TrainingResults.get_training_result_by_task_id(task_id) do
      nil ->
        # 레코드가 없으면 새로 생성
        case UndpApp.TrainingResults.create_completed_training_result(training_result_attrs) do
          {:ok, training_result} ->
            Logger.info("✅ 학습 결과 데이터베이스 저장 완료: ID #{training_result.id}")

            Logger.info(
              "📊 최종 정확도: #{Float.round(final_accuracy, 4)}, 손실: #{Float.round(final_loss, 4)}"
            )

          {:error, changeset} ->
            Logger.error("❌ 데이터베이스 저장 실패: #{inspect(changeset.errors)}")
        end

      existing_record ->
        # 기존 레코드를 completed로 업데이트
        update_attrs = %{
          status: "completed",
          final_accuracy: final_accuracy,
          final_loss: final_loss,
          val_accuracy: val_accuracy,
          val_loss: val_loss,
          training_duration: training_duration,
          total_epochs: total_epochs,
          completed_at: completed_at,
          notes: "모델 학습이 성공적으로 완료되었습니다."
        }

        case UndpApp.TrainingResults.update_training_result(existing_record, update_attrs) do
          {:ok, training_result} ->
            Logger.info("✅ 학습 결과 업데이트 완료: ID #{training_result.id}")

            Logger.info(
              "📊 최종 정확도: #{Float.round(final_accuracy, 4)}, 손실: #{Float.round(final_loss, 4)}"
            )

          {:error, changeset} ->
            Logger.error("❌ 데이터베이스 업데이트 실패: #{inspect(changeset.errors)}")
        end
    end
  end

  defp create_running_training_record(
         task_id,
         project_id,
         model_name,
         target_column,
         selected_columns,
         training_config,
         start_time
       ) do
    started_at = DateTime.from_unix!(start_time, :millisecond)

    training_result_attrs = %{
      task_id: task_id,
      project_id: project_id,
      model_name: model_name,
      target_column: target_column,
      selected_columns: selected_columns,
      training_config: training_config,
      status: "running",
      started_at: started_at,
      total_epochs: @total_epochs,
      notes: "모델 학습이 시작되었습니다."
    }

    case UndpApp.TrainingResults.create_training_result(training_result_attrs) do
      {:ok, training_result} ->
        Logger.info("✅ 학습 시작 레코드 생성 완료: ID #{training_result.id}")

      {:error, changeset} ->
        Logger.error("❌ 학습 시작 레코드 생성 실패: #{inspect(changeset.errors)}")
    end
  end
end
