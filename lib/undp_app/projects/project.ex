defmodule UndpApp.Projects.Project do
  use Ecto.Schema
  import Ecto.Changeset

  schema "projects" do
    field :project_name, :string
    field :project_description, :string
    field :project_status, :string, default: "active"
    field :project_budget, :decimal

    belongs_to :user, UndpApp.Accounts.User
    belongs_to :project_category, UndpApp.Projects.ProjectCategory

    timestamps(type: :utc_datetime)
  end

  @doc """
  A project changeset for creating and updating projects.
  """
  def changeset(project, attrs) do
    project
    |> cast(attrs, [
      :project_name,
      :project_description,
      :project_budget,
      :project_status,
      :user_id,
      :project_category_id
    ])
    |> validate_required([
      :project_name,
      :user_id,
      :project_category_id,
      :project_description,
      :project_budget
    ])
    |> validate_length(:project_name, min: 2, max: 100)
    |> validate_length(:project_description, max: 1000)
    |> validate_inclusion(:project_status, ["active", "completed", "paused", "cancelled"])
    |> foreign_key_constraint(:user_id)
    |> foreign_key_constraint(:project_category_id)
  end
end
