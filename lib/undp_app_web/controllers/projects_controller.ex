defmodule UndpAppWeb.ProjectsController do
  use UndpAppWeb, :controller

  def index(conn, _params) do
    conn
    |> assign(:page_title, "대시보드 화면")
    |> render_inertia("ProjectsPage")
  end
end
