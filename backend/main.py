from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.agent.routes import agent_router
from backend.supervisor.routes import supervisor_router
from fastapi.staticfiles import StaticFiles
from pathlib import Path

app = FastAPI()

# Allow frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(agent_router, prefix="/agent")
app.include_router(supervisor_router, prefix="/supervisor")

# ✅ Serve shared folder
shared_path = Path(__file__).resolve().parents[1] / "shared"
app.mount("/shared", StaticFiles(directory=shared_path), name="shared")

@app.get("/")
def root(): 
    return {"status": "ok", "message": "Frontdesk AI system is running"}
