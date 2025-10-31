import json
import uuid
from datetime import datetime
from pathlib import Path

# Path to shared JSON data
REQ_PATH = Path(__file__).resolve().parents[2] / "shared" / "requests.json"


def safe_load_json(path: Path):
    """Safely load JSON from file, returning [] if file is empty or corrupt."""
    if not path.exists():
        return []
    try:
        with open(path, "r") as f:
            data = f.read().strip()
            if not data:
                return []
            return json.loads(data)
    except json.JSONDecodeError:
        # Corrupted file: reset to empty
        print(f"[WARN] Corrupted JSON file at {path}, resetting...")
        return []


def safe_save_json(path: Path, data):
    """Write JSON data safely to disk."""
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f, indent=2)


async def create_help_request(question: str, caller_id: str):
    """
    Create a new pending help request for supervisor review.
    """
    requests = safe_load_json(REQ_PATH)

    req = {
        "id": str(uuid.uuid4()),
        "question": question,
        "caller_id": caller_id,
        "status": "pending",
        "answer": None,
        "created_at": datetime.utcnow().isoformat(),
        "resolved_at": None,
    }

    requests.append(req)
    safe_save_json(REQ_PATH, requests)

    print(f"[SUPERVISOR ALERT] Help needed for: '{question}'")
    return req


async def get_all_requests():
    """Return all help requests."""
    requests = safe_load_json(REQ_PATH)
    return requests
