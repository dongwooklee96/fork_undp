defmodule UndpApp.Repo.Migrations.CreateProjectCategories do
  use Ecto.Migration

  def up do
    create table(:project_categories) do
      add :name, :string, null: false
      add :description, :text

      timestamps()
    end

    create unique_index(:project_categories, [:name])
  end

  def down do
    drop table(:project_categories)
  end
end
