from fastapi import APIRouter
import json
from pathlib import Path
import uuid
from datetime import datetime

agent_router = APIRouter()

REQ_PATH = Path(__file__).resolve().parents[2] / "shared" / "requests.json"

@agent_router.post("/request_help")
def request_help(caller_id: str, question: str):
    if REQ_PATH.exists():
        with open(REQ_PATH, "r") as f:
            requests = json.load(f)
    else:
        requests = []

    new_request = {
        "id": str(uuid.uuid4()),
        "caller_id": caller_id,
        "question": question,
        "status": "pending",
        "created_at": datetime.utcnow().isoformat(),
    }

    requests.append(new_request)
    with open(REQ_PATH, "w") as f:
        json.dump(requests, f, indent=2)

    print(f"[HELP REQUEST] Caller {caller_id} asked: {question}")
    return new_request
