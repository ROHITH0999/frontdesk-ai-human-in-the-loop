from fastapi import APIRouter
from agent.knowledge_base import get_answer
from supervisor.controller import create_help_request

ai_router = APIRouter()

@ai_router.post("/receive_call")
async def receive_call(question: str, caller_id: str):
    """
    Simulate receiving a phone call from a customer.
    """
    answer = get_answer(question)
    if answer:
        return {"response": f"AI: {answer}"}
    else:
        # Escalate to supervisor
        help_request = await create_help_request(question, caller_id)
        return {
            "response": "AI: Let me check with my supervisor and get back to you.",
            "help_request_id": help_request["id"],
        }
