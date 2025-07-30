defmodule UndpAppWeb.ProjectDetailController do
  use UndpAppWeb, :controller

  def index(conn, %{"id" => _id}) do
    conn
    |> assign(:page_title, "대시보드 화면")
    |> render_inertia("ProjectDetailPage")
  end
end
