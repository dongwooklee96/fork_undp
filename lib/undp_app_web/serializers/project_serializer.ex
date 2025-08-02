defmodule UndpAppWeb.ProjectSerializer do
  @moduledoc """
  Serializer for Project data
  """

  def to_map(project) do
    %{
      id: project.id,
      project_name: project.project_name,
      project_description: project.project_description,
      project_budget: project.project_budget,
      project_status: project.project_status,
      user_id: project.user_id,
      project_category_id: project.project_category_id,
      inserted_at: project.inserted_at,
      updated_at: project.updated_at
    }
  end
end
