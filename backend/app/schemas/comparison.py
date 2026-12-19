
from pydantic import BaseModel

from app.schemas.profile import DeveloperProfile
from app.schemas.repository import RepositoryAnalytics


class DeveloperComparison(BaseModel):
    developer_1: DeveloperProfile
    developer_2: DeveloperProfile

    developer_1_analytics: RepositoryAnalytics
    developer_2_analytics: RepositoryAnalytics

    followers_difference: int
    repositories_difference: int
    stars_difference: int
    forks_difference: int
