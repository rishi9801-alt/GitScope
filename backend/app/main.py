from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.health import router as health_router
from app.api.routes.developers import router as developers_router

app = FastAPI(
    title="GitScope API",
    description="GitHub Developer Intelligence Platform",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://gitscope-platform.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api/v1")
app.include_router(developers_router, prefix="/api/v1")

@app.get("/")
async def root():
    return {
        "message": "Welcome to GitScope API",
        "version": "0.1.0"
    }