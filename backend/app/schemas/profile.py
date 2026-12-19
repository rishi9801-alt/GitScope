
from pydantic import BaseModel, HttpUrl


class DeveloperProfile(BaseModel):
    github_id: int
    username: str
    name: str | None = None
    bio: str | None = None
    avatar_url: HttpUrl
    profile_url: HttpUrl
    location: str | None = None
    company: str | None = None
    blog: str | None = None
    public_repos: int
    public_gists: int
    followers: int
    following: int
    created_at: str
