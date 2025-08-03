defmodule UndpApp.Jobs do
  @moduledoc """
  Oban 작업을 관리하고 조회하는 Context
  """

  import Ecto.Query, warn: false
  alias UndpApp.Repo

  @doc """
  모든 ML 학습 작업 조회
  """
  def list_ml_training_jobs do
    Repo.all(
      from j in "oban_jobs",
        where: j.worker == "Elixir.UndpApp.Workers.MlTrainingWorker",
        order_by: [desc: j.inserted_at],
        select: %{
          id: j.id,
          task_id: fragment("? ->> ?", j.args, "task_id"),
          model: fragment("? ->> ?", j.args, "model"),
          target_column: fragment("? ->> ?", j.args, "target_column"),
          state: j.state,
          queue: j.queue,
          progress: fragment("? ->> ?", j.meta, "progress"),
          attempt: j.attempt,
          max_attempts: j.max_attempts,
          inserted_at: j.inserted_at,
          scheduled_at: j.scheduled_at,
          attempted_at: j.attempted_at,
          completed_at: j.completed_at,
          errors: j.errors,
          args: j.args,
          meta: j.meta
        }
    )
  end

  @doc """
  실행 중인 ML 학습 작업 조회
  """
  def list_running_ml_training_jobs do
    Repo.all(
      from j in "oban_jobs",
        where: j.worker == "Elixir.UndpApp.Workers.MlTrainingWorker" and j.state == "executing",
        order_by: [desc: j.inserted_at],
        select: %{
          id: j.id,
          task_id: fragment("? ->> ?", j.args, "task_id"),
          model: fragment("? ->> ?", j.args, "model"),
          target_column: fragment("? ->> ?", j.args, "target_column"),
          state: j.state,
          progress: fragment("? ->> ?", j.meta, "progress"),
          attempt: j.attempt,
          inserted_at: j.inserted_at,
          attempted_at: j.attempted_at,
          args: j.args,
          meta: j.meta
        }
    )
  end

  @doc """
  완료된 ML 학습 작업 조회
  """
  def list_completed_ml_training_jobs do
    Repo.all(
      from j in "oban_jobs",
        where: j.worker == "Elixir.UndpApp.Workers.MlTrainingWorker" and j.state == "completed",
        order_by: [desc: j.completed_at],
        limit: 50,
        select: %{
          id: j.id,
          task_id: fragment("? ->> ?", j.args, "task_id"),
          model: fragment("? ->> ?", j.args, "model"),
          target_column: fragment("? ->> ?", j.args, "target_column"),
          state: j.state,
          progress: fragment("? ->> ?", j.meta, "progress"),
          inserted_at: j.inserted_at,
          completed_at: j.completed_at,
          args: j.args,
          meta: j.meta
        }
    )
  end

  @doc """
  특정 task_id로 작업 조회
  """
  def get_job_by_task_id(task_id) do
    Repo.one(
      from j in "oban_jobs",
        where: fragment("? ->> ? = ?", j.args, "task_id", ^task_id),
        select: %{
          id: j.id,
          task_id: fragment("? ->> ?", j.args, "task_id"),
          model: fragment("? ->> ?", j.args, "model"),
          target_column: fragment("? ->> ?", j.args, "target_column"),
          state: j.state,
          worker: j.worker,
          queue: j.queue,
          progress: fragment("? ->> ?", j.meta, "progress"),
          attempt: j.attempt,
          max_attempts: j.max_attempts,
          inserted_at: j.inserted_at,
          scheduled_at: j.scheduled_at,
          attempted_at: j.attempted_at,
          completed_at: j.completed_at,
          errors: j.errors,
          args: j.args,
          meta: j.meta
        }
    )
  end

  @doc """
  작업 상태별 개수 조회
  """
  def get_ml_training_jobs_stats do
    stats =
      Repo.all(
        from j in "oban_jobs",
          where: j.worker == "Elixir.UndpApp.Workers.MlTrainingWorker",
          group_by: j.state,
          select: {j.state, count(j.id)}
      )

    Enum.into(stats, %{})
  end

  @doc """
  최근 ML 학습 작업 조회 (N개)
  """
  def list_recent_ml_training_jobs(limit \\ 10) do
    Repo.all(
      from j in "oban_jobs",
        where: j.worker == "Elixir.UndpApp.Workers.MlTrainingWorker",
        order_by: [desc: j.inserted_at],
        limit: ^limit,
        select: %{
          id: j.id,
          task_id: fragment("? ->> ?", j.args, "task_id"),
          model: fragment("? ->> ?", j.args, "model"),
          state: j.state,
          progress: fragment("? ->> ?", j.meta, "progress"),
          inserted_at: j.inserted_at,
          completed_at: j.completed_at,
          errors: j.errors
        }
    )
  end

  @doc """
  특정 프로젝트의 ML 학습 작업 조회
  """
  def list_ml_training_jobs_by_project(project_id) do
    Repo.all(
      from j in "oban_jobs",
        where:
          j.worker == "Elixir.UndpApp.Workers.MlTrainingWorker" and
            fragment("? ->> ? = ?", j.args, "project_id", ^to_string(project_id)),
        order_by: [desc: j.inserted_at],
        select: %{
          id: j.id,
          task_id: fragment("? ->> ?", j.args, "task_id"),
          model: fragment("? ->> ?", j.args, "model"),
          target_column: fragment("? ->> ?", j.args, "target_column"),
          state: j.state,
          progress: fragment("? ->> ?", j.meta, "progress"),
          attempt: j.attempt,
          inserted_at: j.inserted_at,
          completed_at: j.completed_at,
          args: j.args,
          meta: j.meta
        }
    )
  end

  @doc """
  실행 중인 작업 개수
  """
  def count_running_jobs do
    Repo.one(
      from j in "oban_jobs",
        where: j.state == "executing",
        select: count(j.id)
    )
  end

  @doc """
  작업 상태를 사용자 친화적인 텍스트로 변환
  """
  def format_job_state("available"), do: "대기 중"
  def format_job_state("executing"), do: "실행 중"
  def format_job_state("completed"), do: "완료됨"
  def format_job_state("retryable"), do: "재시도 대기"
  def format_job_state("discarded"), do: "폐기됨"
  def format_job_state("cancelled"), do: "취소됨"
  def format_job_state("scheduled"), do: "예약됨"
  def format_job_state(state), do: state

  @doc """
  작업 진행률을 파싱하여 숫자로 반환
  """
  def parse_progress(nil), do: 0.0

  def parse_progress(progress) when is_binary(progress) do
    case Float.parse(progress) do
      {float_val, _} -> float_val
      :error -> 0.0
    end
  end

  def parse_progress(progress) when is_number(progress), do: progress
  def parse_progress(_), do: 0.0
end
