defmodule UndpApp.TrainingResults do
  @moduledoc """
  ML 학습 결과를 관리하는 Context
  """

  import Ecto.Query, warn: false
  alias UndpApp.Repo
  alias UndpApp.ProjectTrainingResult

  @doc """
  모든 학습 결과 조회
  """
  def list_training_results do
    Repo.all(ProjectTrainingResult)
  end

  @doc """
  특정 프로젝트의 학습 결과 조회
  """
  def list_training_results_by_project(project_id) do
    Repo.all(
      from tr in ProjectTrainingResult,
        where: tr.project_id == ^project_id,
        order_by: [desc: tr.completed_at]
    )
  end

  @doc """
  완료된 학습 결과만 조회
  """
  def list_completed_training_results do
    Repo.all(
      from tr in ProjectTrainingResult,
        where: tr.status == "completed",
        order_by: [desc: tr.completed_at]
    )
  end

  @doc """
  실행 중인 학습 결과만 조회
  """
  def list_running_training_results do
    Repo.all(
      from tr in ProjectTrainingResult,
        where: tr.status == "running",
        order_by: [desc: tr.started_at]
    )
  end

  @doc """
  특정 task_id로 학습 결과 조회
  """
  def get_training_result_by_task_id(task_id) do
    Repo.get_by(ProjectTrainingResult, task_id: task_id)
  end

  @doc """
  학습 결과 생성
  """
  def create_training_result(attrs \\ %{}) do
    %ProjectTrainingResult{}
    |> ProjectTrainingResult.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  완료된 학습 결과 생성
  """
  def create_completed_training_result(attrs \\ %{}) do
    ProjectTrainingResult.create_completed_changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  학습 결과 업데이트
  """
  def update_training_result(%ProjectTrainingResult{} = training_result, attrs) do
    training_result
    |> ProjectTrainingResult.changeset(attrs)
    |> Repo.update()
  end

  @doc """
  학습 결과 삭제
  """
  def delete_training_result(%ProjectTrainingResult{} = training_result) do
    Repo.delete(training_result)
  end

  @doc """
  학습 상태별 통계 조회
  """
  def get_training_statistics do
    Repo.all(
      from tr in ProjectTrainingResult,
        group_by: tr.status,
        select: {tr.status, count(tr.id)}
    )
    |> Enum.into(%{})
  end

  @doc """
  최고 성능 모델 조회 (정확도 기준)
  """
  def get_best_training_result_by_accuracy(project_id \\ nil) do
    query =
      from tr in ProjectTrainingResult,
        where: tr.status == "completed" and not is_nil(tr.final_accuracy),
        order_by: [desc: tr.final_accuracy],
        limit: 1

    query =
      if project_id do
        from tr in query, where: tr.project_id == ^project_id
      else
        query
      end

    Repo.one(query)
  end

  @doc """
  모델별 평균 성능 조회
  """
  def get_average_performance_by_model(project_id \\ nil) do
    query =
      from tr in ProjectTrainingResult,
        where: tr.status == "completed" and not is_nil(tr.final_accuracy),
        group_by: tr.model_name,
        select: %{
          model_name: tr.model_name,
          avg_accuracy: avg(tr.final_accuracy),
          avg_loss: avg(tr.final_loss),
          avg_val_accuracy: avg(tr.val_accuracy),
          avg_val_loss: avg(tr.val_loss),
          avg_duration: avg(tr.training_duration),
          count: count(tr.id)
        }

    query =
      if project_id do
        from tr in query, where: tr.project_id == ^project_id
      else
        query
      end

    Repo.all(query)
  end

  @doc """
  최근 N개 학습 결과 조회
  """
  def list_recent_training_results(limit \\ 10) do
    Repo.all(
      from tr in ProjectTrainingResult,
        order_by: [desc: tr.inserted_at],
        limit: ^limit
    )
  end
end
