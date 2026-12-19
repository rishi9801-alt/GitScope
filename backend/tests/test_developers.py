
import httpx
import pytest

from app.main import app
import app.api.routes.developers as developers_routes


@pytest.mark.asyncio
async def test_compare_developers_success(monkeypatch):

    async def mock_get_github_user(username):
        users = {
            "alice": {
                "id": 1,
                "login": "alice",
                "name": "Alice",
                "avatar_url": "https://example.com/alice.png",
                "html_url": "https://github.com/alice",
                "public_repos": 5,
                "public_gists": 2,
                "followers": 100,
                "following": 20,
                "created_at": "2020-01-01T00:00:00Z",
            },
            "bob": {
                "id": 2,
                "login": "bob",
                "name": "Bob",
                "avatar_url": "https://example.com/bob.png",
                "html_url": "https://github.com/bob",
                "public_repos": 3,
                "public_gists": 1,
                "followers": 70,
                "following": 10,
                "created_at": "2021-01-01T00:00:00Z",
            },
        }
        return users[username]

    async def mock_get_github_repositories(username):
        repositories = {
            "alice": [
                {
                    "id": 101,
                    "name": "project-a",
                    "full_name": "alice/project-a",
                    "html_url": "https://github.com/alice/project-a",
                    "language": "Python",
                    "stargazers_count": 50,
                    "forks_count": 10,
                    "open_issues_count": 2,
                    "created_at": "2022-01-01T00:00:00Z",
                    "updated_at": "2024-01-01T00:00:00Z",
                    "fork": False,
                },
                {
                    "id": 102,
                    "name": "project-b",
                    "full_name": "alice/project-b",
                    "html_url": "https://github.com/alice/project-b",
                    "language": "Python",
                    "stargazers_count": 20,
                    "forks_count": 5,
                    "open_issues_count": 1,
                    "created_at": "2022-02-01T00:00:00Z",
                    "updated_at": "2024-02-01T00:00:00Z",
                    "fork": True,
                },
            ],
            "bob": [
                {
                    "id": 201,
                    "name": "project-c",
                    "full_name": "bob/project-c",
                    "html_url": "https://github.com/bob/project-c",
                    "language": "JavaScript",
                    "stargazers_count": 30,
                    "forks_count": 8,
                    "open_issues_count": 3,
                    "created_at": "2023-01-01T00:00:00Z",
                    "updated_at": "2024-03-01T00:00:00Z",
                    "fork": False,
                }
            ],
        }
        return repositories[username]

    monkeypatch.setattr(
        developers_routes,
        "get_github_user",
        mock_get_github_user,
    )

    monkeypatch.setattr(
        developers_routes,
        "get_github_repositories",
        mock_get_github_repositories,
    )

    transport = httpx.ASGITransport(app=app)

    async with httpx.AsyncClient(
        transport=transport,
        base_url="http://test",
    ) as client:
        response = await client.get(
            "/api/v1/developers/compare/alice/bob"
        )

    assert response.status_code == 200

    data = response.json()

    assert data["developer_1"]["username"] == "alice"
    assert data["developer_2"]["username"] == "bob"

    assert data["developer_1_analytics"]["total_repositories"] == 2
    assert data["developer_1_analytics"]["total_stars"] == 70
    assert data["developer_1_analytics"]["total_forks"] == 15

    assert data["followers_difference"] == 30
    assert data["repositories_difference"] == 1
    assert data["stars_difference"] == 40
    assert data["forks_difference"] == 7

@pytest.mark.asyncio
async def test_compare_developers_user_not_found(monkeypatch):

    async def mock_get_github_user(username):
        if username == "unknown":
            raise developers_routes.GitHubServiceError(
                "GitHub user not found."
            )

        return {
            "id": 1,
            "login": "alice",
            "avatar_url": "https://example.com/alice.png",
            "html_url": "https://github.com/alice",
            "public_repos": 1,
            "public_gists": 0,
            "followers": 10,
            "following": 5,
            "created_at": "2020-01-01T00:00:00Z",
        }


    async def mock_get_github_repositories(username):
        return []

    monkeypatch.setattr(
        developers_routes,
        "get_github_user",
        mock_get_github_user,
    )

    monkeypatch.setattr(
        developers_routes,
        "get_github_repositories",
        mock_get_github_repositories,
    )

    transport = httpx.ASGITransport(app=app)

    async with httpx.AsyncClient(
        transport=transport,
        base_url="http://test",
    ) as client:
        response = await client.get(
            "/api/v1/developers/compare/alice/unknown"
        )

    assert response.status_code == 404
    assert response.json()["detail"] == "GitHub user not found."



@pytest.mark.asyncio
async def test_compare_developers_rate_limit(monkeypatch):

    async def mock_get_github_user(username):
        raise developers_routes.GitHubRateLimitError(
            "GitHub API rate limit exceeded."
        )

    async def mock_get_github_repositories(username):
        return []

    monkeypatch.setattr(
        developers_routes,
        "get_github_user",
        mock_get_github_user,
    )

    monkeypatch.setattr(
        developers_routes,
        "get_github_repositories",
        mock_get_github_repositories,
    )

    transport = httpx.ASGITransport(app=app)

    async with httpx.AsyncClient(
        transport=transport,
        base_url="http://test",
    ) as client:
        response = await client.get(
            "/api/v1/developers/compare/alice/bob"
        )

    assert response.status_code == 429
    assert response.json()["detail"] == "GitHub API rate limit exceeded."
