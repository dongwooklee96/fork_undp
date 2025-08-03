defmodule UndpApp.Application do
  # See https://hexdocs.pm/elixir/Application.html
  # for more information on OTP Applications
  @moduledoc false

  use Application

  @impl true
  def start(_type, _args) do
    children = [
      UndpAppWeb.Telemetry,
      UndpApp.Repo,
      {Oban, Application.fetch_env!(:undp_app, Oban)},
      {DNSCluster, query: Application.get_env(:undp_app, :dns_cluster_query) || :ignore},
      {Phoenix.PubSub, name: UndpApp.PubSub},
      # Start the Finch HTTP client for sending emails
      {Finch, name: UndpApp.Finch},
      # Start a worker by calling: UndpApp.Worker.start_link(arg)
      # {UndpApp.Worker, arg},
      # Start to serve requests, typically the last entry
      UndpAppWeb.Endpoint
    ]

    # See https://hexdocs.pm/elixir/Supervisor.html
    # for other strategies and supported options
    opts = [strategy: :one_for_one, name: UndpApp.Supervisor]
    Supervisor.start_link(children, opts)
  end

  # Tell Phoenix to update the endpoint configuration
  # whenever the application is updated.
  @impl true
  def config_change(changed, _new, removed) do
    UndpAppWeb.Endpoint.config_change(changed, removed)
    :ok
  end
end
