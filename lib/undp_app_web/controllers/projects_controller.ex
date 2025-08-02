defmodule UndpAppWeb.ProjectsController do
  use UndpAppWeb, :controller

  alias UndpApp.Projects
  alias UndpAppWeb.ProjectCategorySerializer
  alias UndpAppWeb.ProjectSerializer

  def index(conn, _params) do
    conn
    |> assign(:page_title, "프로젝트 리스트 화면")
    |> assign_prop(
      :projectCategories,
      Projects.list_project_categories() |> Enum.map(&ProjectCategorySerializer.to_map/1)
    )
    |> assign_prop(
      :projects,
      Projects.list_projects() |> Enum.map(&ProjectSerializer.to_map/1)
    )
    |> render_inertia("ProjectsPage")
  end

  def create(
        conn,
        %{
          "project_name" => project_name,
          "project_description" => project_description,
          "project_budget" => project_budget,
          "project_category_id" => project_category_id
        } = _project_params
      ) do
    # Get current user from session
    current_user = conn.assigns.current_user

    # Build project attributes with form data and additional fields
    project_attrs = %{
      "project_name" => project_name,
      "project_description" => project_description,
      "project_budget" => project_budget,
      "project_category_id" => project_category_id,
      "project_status" => "active",
      "user_id" => current_user.id
    }

    case Projects.create_project(project_attrs) do
      {:ok, _project} ->
        conn
        |> put_flash(:info, "프로젝트가 성공적으로 생성되었습니다.")
        |> redirect(to: ~p"/projects")

      {:error, changeset} ->
        conn
        |> assign_errors(changeset)
        |> put_flash(:error, "프로젝트 생성에 실패했습니다.")
        |> redirect(to: ~p"/projects")
    end
  end
end
