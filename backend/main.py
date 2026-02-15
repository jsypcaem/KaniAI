"""KaniAI Backend - FastAPI Application"""
import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from config import settings
from database import init_db

# Import routes
from routes import triage, queue, abdm, patient, admin, federated_learning, edge_deployment


# Lifespan context manager for startup/shutdown
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Handle startup and shutdown events"""
    # Startup
    print("🚀 KaniAI Backend starting...")
    init_db()
    print("✅ Database initialized")
    print(f"📊 Environment: {'DEBUG' if settings.DEBUG else 'PRODUCTION'}")
    print(f"🤖 Mock LLM: {settings.USE_MOCK_LLM}")
    print(f"🏥 Mock ABDM: {settings.USE_MOCK_ABDM}")

    yield

    # Shutdown
    print("🛑 KaniAI Backend shutting down...")


# Create FastAPI app
app = FastAPI(
    title=settings.API_TITLE,
    version=settings.API_VERSION,
    description="AI-powered Smart Patient Triage System for India",
    lifespan=lifespan,
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include routers
app.include_router(triage.router)
app.include_router(queue.router)
app.include_router(abdm.router)
app.include_router(patient.router)
app.include_router(admin.router)
app.include_router(federated_learning.router)
app.include_router(edge_deployment.router)


# Root endpoint
@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "name": "KaniAI India",
        "version": settings.API_VERSION,
        "status": "running",
        "endpoints": {
            "triage": {
                "voice": "POST /api/triage/voice (multipart/form-data)",
                "text": "POST /api/triage/text (application/json)",
            },
            "queue": {
                "list": "GET /api/queue",
                "websocket": "WS /ws/queue",
            },
            "abdm": {
                "lookup": "POST /api/abdm/lookup",
                "otp_verify": "POST /api/abdm/otp-verify",
                "records": "POST /api/abdm/records",
            },
            "patient": {
                "detail": "GET /api/patient/{id}",
                "status": "POST /api/patient/{id}/status",
                "retriage": "POST /api/patient/{id}/retriage",
            },
            "admin": {
                "metrics": "GET /api/admin/metrics",
                "fl_status": "GET /api/admin/fl-status",
                "health": "GET /api/admin/health",
            },
        },
        "docs": "/docs",
    }


# Health check
@app.get("/health")
async def health():
    """Quick health check"""
    return {"status": "healthy"}


# Error handlers
@app.exception_handler(ValueError)
async def value_error_handler(request, exc):
    """Handle ValueError"""
    return JSONResponse(
        status_code=400,
        content={"detail": str(exc)},
    )


@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Handle unexpected exceptions"""
    print(f"❌ Error: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"},
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
        log_level="info",
    )
