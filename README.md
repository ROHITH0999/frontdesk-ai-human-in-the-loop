# 🧠 Frontdesk AI – Smart Helpdesk System

An intelligent helpdesk platform where **frontdesk agents** forward customer questions, and **supervisors** review and respond.  
Each response automatically updates the shared knowledge base, helping the AI learn over time.

---

## 🚀 Features

- 🗂️ **Agent Module** – Submits customer queries via `/agent/request_help`
- 👩‍💼 **Supervisor Module** – Reviews pending questions and responds from the web dashboard
- 📚 **Knowledge Base Learning** – Every supervisor response is saved for future automatic replies
- ⚡ **Real-Time Integration** – Backend (FastAPI) and Frontend (React) communicate live via REST API
- 💾 **Persistent Storage** – All data stored in JSON files inside the `shared/` directory

---

## 🏗️ Project Structure

frontdesk-ai/
├── backend/
│   ├── main.py                      # FastAPI app entrypoint
│   ├── agent/
│   │   ├── routes.py                # Agent API endpoints
│   │   └── knowledge_base.py        # AI learning logic
│   └── supervisor/
│       └── routes.py                # Supervisor API endpoints
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                  # Main app with routing
│   │   ├── pages/
│   │   │   ├── Requests.jsx         # Pending requests UI
│   │   │   ├── LearnedAnswers.jsx   # Learned answers page
│   │   │   └── SupervisorDashboard.jsx
│   │   ├── Navbar.jsx               # Navigation bar (inline CSS)
│   │   └── main.jsx, index.css, etc.
│
└── shared/
    ├── requests.json                # Stores agent-submitted questions
    └── knowledge_base.json          # Stores learned Q&A pairs

---

## ⚙️ Setup & Run Instructions

### 1️⃣ Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate      # On Windows
pip install -r requirements.txt
uvicorn backend.main:app --reload
Server will start at:
👉 http://127.0.0.1:8000

Test routes manually:

GET /supervisor/pending

POST /supervisor/respond

POST /agent/request_help

Docs: http://127.0.0.1:8000/docs

2️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm run dev
Frontend runs at:
👉 http://127.0.0.1:5173

🧩 How It Works
Agent submits a query

bash
Copy code
POST /agent/request_help?caller_id=001&question=Do you offer facial treatments?
Supervisor views pending requests
Opens dashboard → sees all unsolved questions.

Supervisor responds

Click Respond

Type an answer (stored automatically in requests.json)

AI learns the new Q&A in knowledge_base.json

AI can auto-answer future similar questions.

🧠 Example Workflow
Step	Action	Endpoint
1	Agent sends request	/agent/request_help
2	Supervisor reviews pending	/supervisor/pending
3	Supervisor responds	/supervisor/respond
4	AI learns & saves	shared/knowledge_base.json

✅ Sample API Responses
Request Help

json
Copy code
{
  "id": "d66c36e8-f495-4184-8159-98f671f66385",
  "caller_id": "001",
  "question": "Do you offer facial treatments?",
  "status": "pending"
}
Supervisor Respond

json
Copy code
{
  "status": "resolved",
  "id": "d66c36e8-f495-4184-8159-98f671f66385",
  "answer": "Yes, we offer premium facial treatments with organic products."
}
👩‍💻 Technologies Used
Backend: FastAPI (Python)

Frontend: React + Vite

Data Storage: JSON files

Styling: Inline CSS

Runtime: Node.js + Python 3.10+

🏁 Status
✅ Fully functional prototype
🧩 Modular codebase
💡 Demonstrates backend–frontend integration, learning pipeline, and API communication

Author: ROHITH T R
Date: October 2025
Project: Frontdesk AI (Supervisor Assignment)

