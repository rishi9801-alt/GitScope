
import httpx
import pytest

from app.services.github import (
    search_github_users,
    GitHubServiceError,
    GitHubRateLimitError,
    get_github_repositories,
)


@pytest.mark.asyncio
async def test_search_github_users_success(monkeypatch):

    async def mock_get(self, url, headers=None, params=None):
        return httpx.Response(
            200,
            json={
                "total_count": 1,
                "items": [
                    {
                        "id": 1024025,
                        "login": "torvalds",
                        "avatar_url": "https://example.com/avatar.png",
                        "html_url": "https://github.com/torvalds",
                        "score": 1.0,
                    }
                ],
            },
            request=httpx.Request("GET", url),
        )

    monkeypatch.setattr(httpx.AsyncClient, "get", mock_get)

    result = await search_github_users("torvalds", 10)

    assert result["total_count"] == 1
    assert result["items"][0]["login"] == "torvalds"


@pytest.mark.asyncio
async def test_search_github_users_rate_limit(monkeypatch):

    async def mock_get(self, url, headers=None, params=None):
        return httpx.Response(
            403,
            json={"message": "API rate limit exceeded"},
            request=httpx.Request("GET", url),
        )

    monkeypatch.setattr(httpx.AsyncClient, "get", mock_get)

    with pytest.raises(GitHubRateLimitError):
        await search_github_users("torvalds", 10)


@pytest.mark.asyncio
async def test_search_github_users_server_error(monkeypatch):

    async def mock_get(self, url, headers=None, params=None):
        return httpx.Response(
            500,
            json={"message": "Internal Server Error"},
            request=httpx.Request("GET", url),
        )

    monkeypatch.setattr(httpx.AsyncClient, "get", mock_get)

    with pytest.raises(GitHubServiceError):
        await search_github_users("torvalds", 10)

@pytest.mark.asyncio
async def test_search_github_users_timeout(monkeypatch):

    async def mock_get(self, url, headers=None, params=None):
        raise httpx.TimeoutException("Request timed out")

    monkeypatch.setattr(httpx.AsyncClient, "get", mock_get)

    with pytest.raises(GitHubServiceError, match="timed out"):
        await search_github_users("torvalds", 10)


@pytest.mark.asyncio
async def test_search_github_users_connection_error(monkeypatch):

    async def mock_get(self, url, headers=None, params=None):
        raise httpx.ConnectError("Connection failed")

    monkeypatch.setattr(httpx.AsyncClient, "get", mock_get)

    with pytest.raises(GitHubServiceError, match="Unable to connect"):
        await search_github_users("torvalds", 10)


@pytest.mark.asyncio
async def test_get_github_repositories_pagination(monkeypatch):
    calls = []

    async def mock_get(self, url, headers=None, params=None):
        calls.append(params["page"])

        if params["page"] == 1:
            repositories = [
                {"id": i, "name": f"repo-{i}"}
                for i in range(100)
            ]
        else:
            repositories = [
                {"id": 100, "name": "repo-100"}
            ]

        return httpx.Response(
            200,
            json=repositories,
            request=httpx.Request("GET", url),
        )

    monkeypatch.setattr(httpx.AsyncClient, "get", mock_get)

    result = await get_github_repositories("testuser")

    assert len(result) == 101
    assert calls == [1, 2]
    assert result[-1]["name"] == "repo-100"
