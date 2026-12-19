# GitScope — GitHub Developer Intelligence Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge)](https://gitscope-platform.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/rishi9801-alt/GitScope)

GitScope is a full-stack GitHub developer intelligence platform that enables users to discover developers, explore repository statistics, analyze development activity, and compare GitHub profiles through an interactive dashboard.

**Live Application:** https://gitscope-platform.vercel.app

## Features

- **Developer Search:** Search and explore public GitHub developer profiles.
- **Profile Analytics:** View followers, public repositories, and profile statistics.
- **Repository Insights:** Analyze repository stars, forks, original repositories, and programming language distribution.
- **Developer Comparison:** Compare two GitHub developers side by side using profile and repository metrics.
- **Interactive Dashboard:** Explore developer information through a responsive interface.
- **REST API Integration:** Retrieve and process developer and repository data using the GitHub REST API.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS, Vite |
| Backend | Python, FastAPI, Pydantic, HTTPX |
| API | GitHub REST API |
| Deployment | Vercel, Render |
| Testing | Pytest |
| Version Control | Git, GitHub |

## Project Architecture

GitScope uses a separate frontend and backend architecture.

- **Frontend:** React-based interface for searching developers, displaying analytics, and comparing profiles.
- **Backend:** FastAPI application responsible for API requests, data processing, and repository analytics.
- **External API:** GitHub REST API provides public developer and repository information.

## Project Structure

```text
GitScope/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
│
├── src/
│   ├── App.jsx
│   ├── Home.jsx
│   ├── Compare.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/rishi9801-alt/GitScope.git
cd GitScope
```

### 2. Set up the backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend server:

```bash
python -m uvicorn app.main:app --reload
```

Backend URL: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 3. Set up the frontend

Open another terminal in the GitScope project root:

```bash
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/health` | API health check |
| GET | `/api/v1/developers/search` | Search GitHub developers |
| GET | `/api/v1/developers/{username}` | Retrieve developer profile |
| GET | `/api/v1/developers/{username}/repositories` | Retrieve repository analytics |
| GET | `/api/v1/developers/compare/{username1}/{username2}` | Compare two developers |

## Testing

Backend tests are implemented using Pytest.

Run the test suite:

```bash
pytest -v
```

**Latest test result:** 9 tests passed.

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Render |

- **Live Application:** https://gitscope-platform.vercel.app
- **Backend API:** https://gitscope-lbpn.onrender.com
- **API Documentation:** https://gitscope-lbpn.onrender.com/docs

## Screenshots

### Developer Profile & Analytics
![GitScope Home](docs/screenshots/home.png)

### Developer Comparison
![GitScope Compare](docs/screenshots/compare.png)

### Repository Analytics
![GitScope Analytics](docs/screenshots/analytics.png)

## Purpose

GitScope was developed to demonstrate full-stack application development, REST API integration, backend engineering, repository data analysis, and interactive dashboard development.

## Author

**Rishav Raj**

Computer Science and Cybersecurity Student

- **GitHub:** https://github.com/rishi9801-alt
- **LinkedIn:** https://www.linkedin.com/in/rishav-raj-a6a764324/
