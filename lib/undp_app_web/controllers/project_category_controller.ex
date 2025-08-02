defmodule UndpAppWeb.ProjectCategoryController do
  use UndpAppWeb, :controller

  alias UndpApp.Projects
  alias UndpAppWeb.ProjectCategorySerializer

  def index(conn, _params) do
    project_categories = 
      Projects.list_project_categories() 
      |> Enum.map(&ProjectCategorySerializer.to_map/1)

    json(conn, project_categories)
  end
end