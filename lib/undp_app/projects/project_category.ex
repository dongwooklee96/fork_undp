defmodule UndpApp.Projects.ProjectCategory do
  use Ecto.Schema
  import Ecto.Changeset

  schema "project_categories" do
    field :name, :string
    field :description, :string

    has_many :projects, UndpApp.Projects.Project

    timestamps(type: :utc_datetime)
  end

  @doc """
  A project category changeset for creating and updating project categories.
  """
  def changeset(project_category, attrs) do
    project_category
    |> cast(attrs, [:name, :description])
    |> validate_required([:name])
    |> validate_length(:name, min: 2, max: 50)
    |> validate_length(:description, max: 200)
    |> unique_constraint(:name)
  end
end
