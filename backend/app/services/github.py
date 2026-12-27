
import os
import httpx

GITHUB_API_BASE = "https://api.github.com"


def github_headers():
    headers = {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }

    token = os.getenv("GITHUB_TOKEN")

    if token:
        headers["Authorization"] = f"Bearer {token}"

    return headers


class GitHubServiceError(Exception):
    """Base exception for GitHub service errors."""


class GitHubRateLimitError(GitHubServiceError):
    """Raised when GitHub API rate limits are exceeded."""


async def search_github_users(query: str, per_page: int = 10):
    url = f"{GITHUB_API_BASE}/search/users"

    headers = github_headers()

    params = {
        "q": query,
        "per_page": per_page,
    }

    async with httpx.AsyncClient(timeout=15.0) as client:
        try:
            response = await client.get(
                url,
                headers=headers,
                params=params,
            )

            if response.status_code == 403:
                raise GitHubRateLimitError(
                    "GitHub API rate limit exceeded."
                )

            response.raise_for_status()
            return response.json()

        except httpx.TimeoutException as exc:
            raise GitHubServiceError(
                "GitHub API request timed out."
            ) from exc

        except httpx.HTTPStatusError as exc:
            raise GitHubServiceError(
                f"GitHub API returned status {exc.response.status_code}."
            ) from exc

        except httpx.RequestError as exc:
            raise GitHubServiceError(
                "Unable to connect to GitHub API."
            ) from exc


async def get_github_user(username: str):
    url = f"{GITHUB_API_BASE}/users/{username}"

    headers = github_headers()

    async with httpx.AsyncClient(timeout=15.0) as client:
        try:
            response = await client.get(
                url,
                headers=headers,
            )

            if response.status_code == 403:
                raise GitHubRateLimitError(
                    "GitHub API rate limit exceeded."
                )

            if response.status_code == 404:
                raise GitHubServiceError(
                    "GitHub user not found."
                )

            response.raise_for_status()
            return response.json()

        except httpx.TimeoutException as exc:
            raise GitHubServiceError(
                "GitHub API request timed out."
            ) from exc

        except httpx.HTTPStatusError as exc:
            raise GitHubServiceError(
                f"GitHub API returned status {exc.response.status_code}."
            ) from exc

        except httpx.RequestError as exc:
            raise GitHubServiceError(
                "Unable to connect to GitHub API."
            ) from exc


async def get_github_repositories(username: str):
    url = f"{GITHUB_API_BASE}/users/{username}/repos"

    headers = github_headers()

    all_repositories = []
    page = 1

    async with httpx.AsyncClient(timeout=20.0) as client:
        try:
            while True:
                params = {
                    "per_page": 100,
                    "page": page,
                    "sort": "updated",
                    "direction": "desc",
                }

                response = await client.get(
                    url,
                    headers=headers,
                    params=params,
                )

                if response.status_code == 403:
                    raise GitHubRateLimitError(
                        "GitHub API rate limit exceeded."
                    )

                if response.status_code == 404:
                    raise GitHubServiceError(
                        "GitHub user not found."
                    )

                response.raise_for_status()

                repositories = response.json()

                if not repositories:
                    break

                all_repositories.extend(repositories)

                if len(repositories) < 100:
                    break

                page += 1

            return all_repositories

        except httpx.TimeoutException as exc:
            raise GitHubServiceError(
                "GitHub API request timed out."
            ) from exc

        except httpx.HTTPStatusError as exc:
            raise GitHubServiceError(
                f"GitHub API returned status {exc.response.status_code}."
            ) from exc

        except httpx.RequestError as exc:
            raise GitHubServiceError(
                "Unable to connect to GitHub API."
            ) from exc
