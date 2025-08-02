defmodule UndpApp.Repo.Migrations.CreateProjects do
  use Ecto.Migration

  def up do
    create table(:projects) do
      add :project_name, :string, null: false
      add :project_description, :text
      add :project_status, :string, default: "active", null: false
      add :project_budget, :decimal, precision: 15, scale: 2
      add :user_id, :integer, null: false
      add :project_category_id, :integer

      timestamps(type: :utc_datetime)
    end

    create index(:projects, [:user_id])
    create index(:projects, [:project_category_id])
    create index(:projects, [:project_status])
  end

  def down do
    drop table(:projects)
  end
end
