defmodule UndpApp.Repo do
  use Ecto.Repo,
    otp_app: :undp_app,
    adapter: Ecto.Adapters.Postgres
end
