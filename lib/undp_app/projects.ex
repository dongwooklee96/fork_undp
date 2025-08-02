defmodule UndpApp.Projects do
  @moduledoc """
  The Projects context.
  """

  import Ecto.Query, warn: false
  alias UndpApp.Repo

  alias UndpApp.Projects.{Project, ProjectCategory}

  @doc """
  Returns the list of projects.

  ## Examples

      iex> list_projects()
      [%Project{}, ...]

  """
  def list_projects do
    Project
    |> Repo.all()
  end

  @doc """
  Returns the list of projects for a specific user.

  ## Examples

      iex> list_projects_by_user(123)
      [%Project{}, ...]

  """
  def list_projects_by_user(user_id) do
    from(p in Project, where: p.user_id == ^user_id)
    |> Repo.all()
  end

  @doc """
  Gets a single project.

  Raises `Ecto.NoResultsError` if the Project does not exist.

  ## Examples

      iex> get_project!(123)
      %Project{}

      iex> get_project!(456)
      ** (Ecto.NoResultsError)

  """
  def get_project!(id), do: Repo.get!(Project, id)

  @doc """
  Gets a single project by id and user_id.

  Returns nil if the Project does not exist or doesn't belong to the user.

  ## Examples

      iex> get_project_by_user(123, 456)
      %Project{}

      iex> get_project_by_user(123, 999)
      nil

  """
  def get_project_by_user(id, user_id) do
    from(p in Project, where: p.id == ^id and p.user_id == ^user_id)
    |> Repo.one()
  end

  @doc """
  Creates a project.

  ## Examples

      iex> create_project(%{field: value})
      {:ok, %Project{}}

      iex> create_project(%{field: bad_value})
      {:error, %Ecto.Changeset{}}

  """
  def create_project(attrs \\ %{}) do
    %Project{}
    |> Project.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  Updates a project.

  ## Examples

      iex> update_project(project, %{field: new_value})
      {:ok, %Project{}}

      iex> update_project(project, %{field: bad_value})
      {:error, %Ecto.Changeset{}}

  """
  def update_project(%Project{} = project, attrs) do
    project
    |> Project.changeset(attrs)
    |> Repo.update()
  end

  @doc """
  Deletes a project.

  ## Examples

      iex> delete_project(project)
      {:ok, %Project{}}

      iex> delete_project(project)
      {:error, %Ecto.Changeset{}}

  """
  def delete_project(%Project{} = project) do
    Repo.delete(project)
  end

  @doc """
  Returns an `%Ecto.Changeset{}` for tracking project changes.

  ## Examples

      iex> change_project(project)
      %Ecto.Changeset{data: %Project{}}

  """
  def change_project(%Project{} = project, attrs \\ %{}) do
    Project.changeset(project, attrs)
  end

  @doc """
  Gets projects by status.

  ## Examples

      iex> get_projects_by_status("active")
      [%Project{}, ...]

  """
  def get_projects_by_status(status) when is_binary(status) do
    from(p in Project, where: p.project_status == ^status)
    |> Repo.all()
  end

  @doc """
  Gets projects by category ID.

  ## Examples

      iex> get_projects_by_category_id(1)
      [%Project{}, ...]

  """
  def get_projects_by_category_id(category_id) when is_integer(category_id) do
    from(p in Project, where: p.project_category_id == ^category_id)
    |> Repo.all()
  end

  @doc """
  Searches projects by name.

  ## Examples

      iex> search_projects_by_name("water")
      [%Project{}, ...]

  """
  def search_projects_by_name(name) when is_binary(name) do
    search_term = "%#{name}%"

    from(p in Project, where: ilike(p.project_name, ^search_term))
    |> Repo.all()
  end

  ## Project Categories

  @doc """
  Returns the list of project categories.

  ## Examples

      iex> list_project_categories()
      [%ProjectCategory{}, ...]

  """
  def list_project_categories do
    Repo.all(ProjectCategory)
  end

  @doc """
  Gets a single project category.

  Raises `Ecto.NoResultsError` if the Project Category does not exist.

  ## Examples

      iex> get_project_category!(123)
      %ProjectCategory{}

      iex> get_project_category!(456)
      ** (Ecto.NoResultsError)

  """
  def get_project_category!(id), do: Repo.get!(ProjectCategory, id)

  @doc """
  Creates a project category.

  ## Examples

      iex> create_project_category(%{field: value})
      {:ok, %ProjectCategory{}}

      iex> create_project_category(%{field: bad_value})
      {:error, %Ecto.Changeset{}}

  """
  def create_project_category(attrs \\ %{}) do
    %ProjectCategory{}
    |> ProjectCategory.changeset(attrs)
    |> Repo.insert()
  end

  @doc """
  Updates a project category.

  ## Examples

      iex> update_project_category(project_category, %{field: new_value})
      {:ok, %ProjectCategory{}}

      iex> update_project_category(project_category, %{field: bad_value})
      {:error, %Ecto.Changeset{}}

  """
  def update_project_category(%ProjectCategory{} = project_category, attrs) do
    project_category
    |> ProjectCategory.changeset(attrs)
    |> Repo.update()
  end

  @doc """
  Deletes a project category.

  ## Examples

      iex> delete_project_category(project_category)
      {:ok, %ProjectCategory{}}

      iex> delete_project_category(project_category)
      {:error, %Ecto.Changeset{}}

  """
  def delete_project_category(%ProjectCategory{} = project_category) do
    Repo.delete(project_category)
  end

  @doc """
  Returns an `%Ecto.Changeset{}` for tracking project category changes.

  ## Examples

      iex> change_project_category(project_category)
      %Ecto.Changeset{data: %ProjectCategory{}}

  """
  def change_project_category(%ProjectCategory{} = project_category, attrs \\ %{}) do
    ProjectCategory.changeset(project_category, attrs)
  end
end
