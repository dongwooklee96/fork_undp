defmodule UndpAppWeb.Router do
  use UndpAppWeb, :router

  import Oban.Web.Router
  import UndpAppWeb.UserAuth

  pipeline :browser do
    plug :accepts, ["html"]
    plug :fetch_session
    plug :fetch_live_flash
    plug :put_root_layout, html: {UndpAppWeb.Layouts, :root}
    plug :protect_from_forgery
    plug :put_secure_browser_headers
    plug :fetch_current_user
    plug Inertia.Plug
  end

  pipeline :authenticated do
    plug UndpAppWeb.AuthPlug, :user_required
  end

  pipeline :unauthenticated do
    plug UndpAppWeb.AuthPlug, :no_user
  end

  pipeline :auth_optional do
    plug UndpAppWeb.AuthPlug, :user_optional
  end

  pipeline :api do
    plug :accepts, ["json"]
  end

  scope "/", UndpAppWeb do
    pipe_through [:browser, :authenticated]

    get "/settings", SettingsController, :index
    post "/projects/create", ProjectsController, :create
  end

  scope "/", UndpAppWeb do
    pipe_through [:browser, :auth_optional]

    get "/dashboard", DashboardController, :dashboard
    get "/projects", ProjectsController, :index
    get "/projects/:id/detail", ProjectDetailController, :index
    post "/projects/:id/start_training", ProjectDetailController, :start_training
    get "/analytics", AnalyticsController, :index
    get "/analytics/:id/detail", AnalyticsDetailController, :index

    get "/", PageController, :home
  end

  scope "/", UndpAppWeb do
    pipe_through [:browser, :unauthenticated]

    get "/register", RegisterController, :index
    post "/register", RegisterController, :register

    get "/login", LoginController, :index
    post "/login", LoginController, :login
  end

  # Other scopes may use custom stacks.
  # scope "/api", UndpAppWeb do
  #   pipe_through :api
  # end

  # Enable LiveDashboard and Swoosh mailbox preview in development
  if Application.compile_env(:undp_app, :dev_routes) do
    # If you want to use the LiveDashboard in production, you should put
    # it behind authentication and allow only admins to access it.
    # If your application does not have an admins-only section yet,
    # you can use Plug.BasicAuth to set up some basic authentication
    # as long as you are also using SSL (which you should anyway).
    import Phoenix.LiveDashboard.Router

    scope "/dev" do
      pipe_through :browser

      live_dashboard "/dashboard", metrics: UndpAppWeb.Telemetry
      forward "/mailbox", Plug.Swoosh.MailboxPreview
    end

    scope "/" do
      pipe_through :browser

      oban_dashboard("/oban")
    end
  end

  ## Authentication routes

  scope "/", UndpAppWeb do
    pipe_through [:browser, :redirect_if_user_is_authenticated]

    live_session :redirect_if_user_is_authenticated,
      on_mount: [{UndpAppWeb.UserAuth, :redirect_if_user_is_authenticated}] do
      live "/users/register", UserRegistrationLive, :new
      live "/users/log_in", UserLoginLive, :new
      live "/users/reset_password", UserForgotPasswordLive, :new
      live "/users/reset_password/:token", UserResetPasswordLive, :edit
    end

    post "/users/log_in", UserSessionController, :create
  end

  scope "/", UndpAppWeb do
    pipe_through [:browser, :require_authenticated_user]

    live_session :require_authenticated_user,
      on_mount: [{UndpAppWeb.UserAuth, :ensure_authenticated}] do
      live "/users/settings", UserSettingsLive, :edit
      live "/users/settings/confirm_email/:token", UserSettingsLive, :confirm_email
    end
  end

  scope "/", UndpAppWeb do
    pipe_through [:browser]

    delete "/users/log_out", UserSessionController, :delete

    live_session :current_user,
      on_mount: [{UndpAppWeb.UserAuth, :mount_current_user}] do
      live "/users/confirm/:token", UserConfirmationLive, :edit
      live "/users/confirm", UserConfirmationInstructionsLive, :new
    end
  end
end
