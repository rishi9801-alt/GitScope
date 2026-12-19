
from pydantic import BaseModel, HttpUrl


class Developer(BaseModel):
    github_id: int
    username: str
    avatar_url: HttpUrl
    profile_url: HttpUrl
    score: float


class DeveloperSearchResponse(BaseModel):
    total_count: int
    developers: list[Developer]
