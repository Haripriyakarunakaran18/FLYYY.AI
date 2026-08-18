from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.agent import router as agent_router
from app.api.traces import router as traces_router


app = FastAPI(
    title="FLYYY.AI Agent Tracing API",
    description="API for tracing and visualizing AI agent executions.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    agent_router,
    prefix="/api/agent",
    tags=["Agent"],
)

app.include_router(
    traces_router,
    prefix="/api",
    tags=["Tracing"],
)


@app.get("/")
def root():
    return {
        "message": "FLYYY.AI Agent Tracing API",
        "status": "running",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
    }