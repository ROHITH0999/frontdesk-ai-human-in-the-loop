from fastapi import APIRouter
import json
from pathlib import Path
from backend.agent.knowledge_base import add_answer

supervisor_router = APIRouter()

REQ_PATH = Path(__file__).resolve().parents[2] / "shared" / "requests.json"

@supervisor_router.get("/pending")
def get_pending_requests():
    if REQ_PATH.exists():
        with open(REQ_PATH, "r") as f:
            requests = json.load(f)
            return [r for r in requests if r["status"] == "pending"]
    return []

@supervisor_router.post("/respond")
def respond(request_id: str, answer: str):
    if REQ_PATH.exists():
        with open(REQ_PATH, "r") as f:
            requests = json.load(f)
    else:
        return {"error": "No requests found"}

    updated = []
    target = None
    for r in requests:
        if r["id"] == request_id:
            r["status"] = "resolved"
            r["answer"] = answer
            target = r
        updated.append(r)

    with open(REQ_PATH, "w") as f:
        json.dump(updated, f, indent=2)

    # Update KB so AI learns
    add_answer(target["question"], answer)

    print(f"[AI FOLLOW-UP] To caller {target['caller_id']}: {answer}")
    return {"status": "resolved", "id": request_id, "answer": answer}
