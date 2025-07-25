defmodule UndpAppWeb.UserSerializer do
  def to_map(user = %UndpApp.Accounts.User{}) do
    %{
      id: user.id,
      nickname: user.nickname,
      email: user.email
    }
  end

  def assign_prop(conn, name, user) do
    Inertia.Controller.assign_prop(conn, name, fn -> user && to_map(user) end)
  end
end
