defmodule UndpAppWeb.ProjectCategorySerializer do
  def to_map(category = %UndpApp.Projects.ProjectCategory{}) do
    %{
      id: category.id,
      name: category.name,
      description: category.description,
      inserted_at: category.inserted_at,
      updated_at: category.updated_at
    }
  end
end
