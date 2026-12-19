# GitScope — GitHub Developer Intelligence Platform

GitScope is a full-stack web application that helps users explore GitHub developers, analyze repository statistics, and compare developers through an interactive dashboard.

## Features

- **Developer Search:** Search and explore public GitHub developer profiles.
- **Profile Analytics:** View followers, repositories, stars, and other profile statistics.
- **Repository Insights:** Analyze original repositories, forks, stars, and programming language distribution.
- **Developer Comparison:** Compare two GitHub developers side by side.
- **Interactive Dashboard:** Explore GitHub data through a clean and responsive interface.

## Technology Stack

### Frontend
- React
- JavaScript
- Tailwind CSS
- Vite

### Backend
- Python
- FastAPI
- Pydantic
- HTTPX

### Data Source
- GitHub REST API

## Project Structure

```text
github-profile-finder/
│
├── backend/
│   ├── app/
│   │   ├── api/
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
├── requirements.txt
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/rishi9801-alt/GitScope.git
cd YOUR_REPOSITORY
```

### 2. Start the backend

```bash
cd backend
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the API:

```bash
python -m uvicorn app.main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Start the frontend

Open another terminal in the project root:

```bash
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/health` | API health check |
| GET | `/api/v1/developers/search` | Search developers |
| GET | `/api/v1/developers/{username}` | Get developer profile |
| GET | `/api/v1/developers/{username}/repositories` | Repository analytics |
| GET | `/api/v1/developers/compare/{username1}/{username2}` | Compare developers |

## Testing

Run backend tests:

```bash
pytest -v
```

Current backend test result: **9 tests passed.**


# GitScope — GitHub Developer Intelligence Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge)](https://gitscope-platform.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/rishi9801-alt/GitScope)

## Live Demo

Explore GitScope: https://gitscope-platform.vercel.app

## Screenshots

### Developer Profile & Analytics
![GitScope Home](docs/screenshots/home.png)

### Developer Comparison
![GitScope Compare](docs/screenshots/compare.png)

### Repository Analytics
![GitScope Analytics](docs/screenshots/analytics.png)


## Purpose

GitScope was developed as a full-stack development project to demonstrate API integration, backend development, frontend engineering, data processing, and interactive dashboard design.

## Author

**Rishav Raj**

Computer Science and Cybersecurity Student

- GitHub: [rishi9801-alt](https://github.com/rishi9801-alt)
- LinkedIn: [Rishav Raj](https://www.linkedin.com/in/rishav-raj-a6a764324/)
