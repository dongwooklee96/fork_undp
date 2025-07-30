defmodule UndpAppWeb.AnalyticsDetailController do
  use UndpAppWeb, :controller

  def index(conn, %{"id" => id} = _params) do
    conn
    |> assign(:page_title, "분석 페이지")
    |> assign_prop(:analysis_id, id)
    |> assign_prop(:is_analyze, id == "1")
    |> render_inertia("AnalyticsDetailPage")
  end
end
