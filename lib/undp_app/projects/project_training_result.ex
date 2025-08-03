defmodule UndpApp.ProjectTrainingResult do
  use Ecto.Schema
  import Ecto.Changeset

  schema "project_training_results" do
    field :status, :string
    field :started_at, :utc_datetime
    field :task_id, :string
    field :model_name, :string
    field :target_column, :string
    field :selected_columns, {:array, :string}
    field :training_config, :map
    field :final_accuracy, :float
    field :final_loss, :float
    field :val_accuracy, :float
    field :val_loss, :float
    field :training_duration, :integer
    field :total_epochs, :integer
    field :completed_at, :utc_datetime
    field :model_path, :string
    field :notes, :string

    belongs_to :project, UndpApp.Projects.Project

    timestamps(type: :utc_datetime)
  end

  @doc false
  def changeset(training_result, attrs) do
    training_result
    |> cast(attrs, [
      :task_id,
      :project_id,
      :model_name,
      :target_column,
      :selected_columns,
      :training_config,
      :final_accuracy,
      :final_loss,
      :val_accuracy,
      :val_loss,
      :training_duration,
      :total_epochs,
      :status,
      :started_at,
      :completed_at,
      :model_path,
      :notes
    ])
    |> validate_required([:task_id, :project_id, :model_name, :target_column, :status])
    |> validate_inclusion(:status, ["running", "completed", "failed", "cancelled"])
    |> validate_number(:final_accuracy, greater_than_or_equal_to: 0.0, less_than_or_equal_to: 1.0)
    |> validate_number(:val_accuracy, greater_than_or_equal_to: 0.0, less_than_or_equal_to: 1.0)
    |> validate_number(:final_loss, greater_than_or_equal_to: 0.0)
    |> validate_number(:val_loss, greater_than_or_equal_to: 0.0)
    |> validate_number(:training_duration, greater_than_or_equal_to: 0)
    |> validate_number(:total_epochs, greater_than: 0)
    |> unique_constraint(:task_id)
  end

  @doc """
  완료된 학습 결과를 생성하는 changeset
  """
  def create_completed_changeset(attrs) do
    %__MODULE__{}
    |> cast(attrs, [
      :task_id,
      :project_id,
      :model_name,
      :target_column,
      :selected_columns,
      :training_config,
      :final_accuracy,
      :final_loss,
      :val_accuracy,
      :val_loss,
      :training_duration,
      :total_epochs,
      :started_at,
      :completed_at,
      :model_path,
      :notes
    ])
    |> put_change(:status, "completed")
    |> validate_required([
      :task_id,
      :project_id,
      :model_name,
      :target_column,
      :final_accuracy,
      :final_loss,
      :val_accuracy,
      :val_loss,
      :training_duration,
      :total_epochs,
      :started_at,
      :completed_at
    ])
    |> validate_number(:final_accuracy, greater_than_or_equal_to: 0.0, less_than_or_equal_to: 1.0)
    |> validate_number(:val_accuracy, greater_than_or_equal_to: 0.0, less_than_or_equal_to: 1.0)
    |> validate_number(:final_loss, greater_than_or_equal_to: 0.0)
    |> validate_number(:val_loss, greater_than_or_equal_to: 0.0)
    |> validate_number(:training_duration, greater_than_or_equal_to: 0)
    |> validate_number(:total_epochs, greater_than: 0)
    |> unique_constraint(:task_id)
  end
end
