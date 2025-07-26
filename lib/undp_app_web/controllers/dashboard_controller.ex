defmodule UndpAppWeb.DashboardController do
  use UndpAppWeb, :controller

  def dashboard(conn, _params) do
    conn
    |> assign(:page_title, "대시보드 화면")
    |> render_inertia("DashBoardPage")
  end
end
