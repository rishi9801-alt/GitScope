
from pydantic import BaseModel, HttpUrl


class Repository(BaseModel):
    github_id: int
    name: str
    full_name: str
    description: str | None = None
    html_url: HttpUrl
    language: str | None = None
    stargazers_count: int
    forks_count: int
    open_issues_count: int
    created_at: str
    updated_at: str
    is_fork: bool



class RepositoryAnalytics(BaseModel):
    username: str

    total_repositories: int
    total_stars: int
    total_forks: int

    original_repositories: int
    fork_repositories: int

    original_stars: int
    fork_stars: int

    most_starred_repository: str | None = None

    language_distribution: dict[str, int]

    repositories: list[Repository]
