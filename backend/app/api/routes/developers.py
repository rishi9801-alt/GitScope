
from fastapi import APIRouter, HTTPException, Query

from app.services.github import get_github_user
from app.schemas.profile import DeveloperProfile
from collections import Counter

from app.services.github import get_github_repositories
from app.schemas.repository import Repository, RepositoryAnalytics
from app.schemas.comparison import DeveloperComparison
import asyncio
from app.services.github import (
    search_github_users,
    GitHubServiceError,
    GitHubRateLimitError,
)
from app.schemas.developer import (
    Developer,
    DeveloperSearchResponse,
)

router = APIRouter(prefix="/developers", tags=["Developers"])


def calculate_repository_analytics(username: str, repos_data: list):
    repositories = [
        Repository(
            github_id=repo["id"],
            name=repo["name"],
            full_name=repo["full_name"],
            description=repo.get("description"),
            html_url=repo["html_url"],
            language=repo.get("language"),
            stargazers_count=repo["stargazers_count"],
            forks_count=repo["forks_count"],
            open_issues_count=repo["open_issues_count"],
            created_at=repo["created_at"],
            updated_at=repo["updated_at"],
            is_fork=repo["fork"],
        )
        for repo in repos_data
    ]

    original_repositories = [
        repo for repo in repositories if not repo.is_fork
    ]

    fork_repositories = [
        repo for repo in repositories if repo.is_fork
    ]

    language_counts = Counter(
        repo.language for repo in repositories if repo.language
    )

    total_stars = sum(repo.stargazers_count for repo in repositories)
    total_forks = sum(repo.forks_count for repo in repositories)

    most_starred = max(
        repositories,
        key=lambda repo: repo.stargazers_count,
        default=None,
    )

    return RepositoryAnalytics(
        username=username,
        total_repositories=len(repositories),
        total_stars=total_stars,
        total_forks=total_forks,
        original_repositories=len(original_repositories),
        fork_repositories=len(fork_repositories),
        original_stars=sum(
            repo.stargazers_count for repo in original_repositories
        ),
        fork_stars=sum(
            repo.stargazers_count for repo in fork_repositories
        ),
        most_starred_repository=(
            most_starred.full_name if most_starred else None
        ),
        language_distribution=dict(language_counts),
        repositories=repositories,
    )

@router.get("/search", response_model=DeveloperSearchResponse)
async def search_developers(
    q: str = Query(..., min_length=1, description="GitHub username or search query"),
    per_page: int = Query(10, ge=1, le=30),
):
    try:
        data = await search_github_users(q, per_page)

        developers = [
            Developer(
                github_id=user["id"],
                username=user["login"],
                avatar_url=user["avatar_url"],
                profile_url=user["html_url"],
                score=user["score"],
            )
            for user in data.get("items", [])
        ]

        return DeveloperSearchResponse(
            total_count=data.get("total_count", 0),
            developers=developers,
        )

    except GitHubRateLimitError as exc:
        raise HTTPException(status_code=429, detail=str(exc))

    except GitHubServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc))

@router.get("/{username}", response_model=DeveloperProfile)
async def get_developer_profile(username: str):
    try:
        data = await get_github_user(username)

        return DeveloperProfile(
            github_id=data["id"],
            username=data["login"],
            name=data.get("name"),
            bio=data.get("bio"),
            avatar_url=data["avatar_url"],
            profile_url=data["html_url"],
            location=data.get("location"),
            company=data.get("company"),
            blog=data.get("blog"),
            public_repos=data["public_repos"],
            public_gists=data["public_gists"],
            followers=data["followers"],
            following=data["following"],
            created_at=data["created_at"],
        )

    except GitHubRateLimitError as exc:
        raise HTTPException(status_code=429, detail=str(exc))

    except GitHubServiceError as exc:
        status_code = 404 if "not found" in str(exc).lower() else 502
        raise HTTPException(status_code=status_code, detail=str(exc))



@router.get("/{username}/repositories", response_model=RepositoryAnalytics)
async def get_developer_repositories(username: str):
    try:
        data = await get_github_repositories(username)

        return calculate_repository_analytics(username, data)

    except GitHubRateLimitError as exc:
        raise HTTPException(status_code=429, detail=str(exc))

    except GitHubServiceError as exc:
        status_code = 404 if "not found" in str(exc).lower() else 502
        raise HTTPException(status_code=status_code, detail=str(exc))


@router.get("/compare/{username1}/{username2}", response_model=DeveloperComparison)
async def compare_developers(username1: str, username2: str):
    try:
        profile1_data, profile2_data, repos1_data, repos2_data = await asyncio.gather(
            get_github_user(username1),
            get_github_user(username2),
            get_github_repositories(username1),
            get_github_repositories(username2),
        )

        profile1 = DeveloperProfile(
            github_id=profile1_data["id"],
            username=profile1_data["login"],
            name=profile1_data.get("name"),
            bio=profile1_data.get("bio"),
            avatar_url=profile1_data["avatar_url"],
            profile_url=profile1_data["html_url"],
            location=profile1_data.get("location"),
            company=profile1_data.get("company"),
            blog=profile1_data.get("blog"),
            public_repos=profile1_data["public_repos"],
            public_gists=profile1_data["public_gists"],
            followers=profile1_data["followers"],
            following=profile1_data["following"],
            created_at=profile1_data["created_at"],
        )

        profile2 = DeveloperProfile(
            github_id=profile2_data["id"],
            username=profile2_data["login"],
            name=profile2_data.get("name"),
            bio=profile2_data.get("bio"),
            avatar_url=profile2_data["avatar_url"],
            profile_url=profile2_data["html_url"],
            location=profile2_data.get("location"),
            company=profile2_data.get("company"),
            blog=profile2_data.get("blog"),
            public_repos=profile2_data["public_repos"],
            public_gists=profile2_data["public_gists"],
            followers=profile2_data["followers"],
            following=profile2_data["following"],
            created_at=profile2_data["created_at"],
        )

        analytics1 = calculate_repository_analytics(username1, repos1_data)
        analytics2 = calculate_repository_analytics(username2, repos2_data)

        return DeveloperComparison(
            developer_1=profile1,
            developer_2=profile2,
            developer_1_analytics=analytics1,
            developer_2_analytics=analytics2,
            followers_difference=profile1.followers - profile2.followers,
            repositories_difference=(
                analytics1.total_repositories - analytics2.total_repositories
            ),
            stars_difference=(
                analytics1.total_stars - analytics2.total_stars
            ),
            forks_difference=(
                analytics1.total_forks - analytics2.total_forks
            ),
        )

    except GitHubRateLimitError as exc:
        raise HTTPException(status_code=429, detail=str(exc))

    except GitHubServiceError as exc:
        status_code = 404 if "not found" in str(exc).lower() else 502
        raise HTTPException(status_code=status_code, detail=str(exc))
