import json
from pathlib import Path

KB_PATH = Path(__file__).resolve().parents[2] / "shared" / "knowledge_base.json"

def load_knowledge_base():
    if KB_PATH.exists():
        with open(KB_PATH, "r") as f:
            return json.load(f)
    return {}

def save_knowledge_base(kb):
    with open(KB_PATH, "w") as f:
        json.dump(kb, f, indent=2)

def get_answer(question: str):
    kb = load_knowledge_base()
    for key, val in kb.items():
        if key.lower() in question.lower():
            return val
    return None

def add_answer(question: str, answer: str):
    kb = load_knowledge_base()
    kb[question.lower()] = answer
    save_knowledge_base(kb)
