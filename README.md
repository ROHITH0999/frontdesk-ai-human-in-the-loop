🧠 Frontdesk AI – Smart Helpdesk & Offline Voice System

An intelligent human-in-the-loop helpdesk platform where frontdesk agents forward customer questions and supervisors review and respond.
With every new response, the system automatically learns and updates its shared knowledge base — and now it even works offline with speech!

🚀 Features

🗂️ Agent Module – Submits customer queries via /agent/request_help

👩‍💼 Supervisor Module – Web dashboard to view and respond to pending questions

🧠 Knowledge Learning System – Every supervisor answer is saved and used for future responses

🎙️ Offline Voice Mode – Uses Vosk for speech recognition and gTTS for text-to-speech (no internet required)

⚡ Real-Time Integration – FastAPI backend + React frontend connected through REST APIs

💾 Persistent Storage – All data stored in JSON files under shared/ directory

🏗️ Project Structure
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


Backend starts at:
👉 http://127.0.0.1:8000

Check docs at:
👉 http://127.0.0.1:8000/docs

🖥️ 2️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs at:
👉 http://localhost:5173

🎙️ 3️⃣ Run the Offline Voice Agent

Make sure your Vosk model is downloaded and extracted at:

backend/models/vosk-model-small-en-us-0.15/


Then run:

cd backend
python agent/livekit_agent.py


Speak into your mic — the agent will recognize your voice, check its knowledge base, and respond using gTTS audio.
If it doesn’t know the answer, it will ask the supervisor and automatically learn the new response once it’s added.

🧠 How It Works
Step	Action	Endpoint
1️⃣	Agent sends request	/agent/request_help
2️⃣	Supervisor reviews pending	/supervisor/pending
3️⃣	Supervisor responds	/supervisor/respond
4️⃣	AI learns & updates	shared/knowledge_base.json
🧩 Example Workflow

Agent → Supervisor → AI Learning Cycle

Customer asks: “Do you offer facial treatments?”

Agent posts to backend → requests.json

Supervisor opens dashboard and responds:

“Yes, we offer premium facial treatments with organic products.”

AI saves this in knowledge_base.json and answers it automatically next time 🎉

✅ Sample API
📨 Request Help
POST /agent/request_help?caller_id=001&question=Do you offer facial treatments?


Response:

{
  "id": "d66c36e8-f495-4184-8159-98f671f66385",
  "caller_id": "001",
  "question": "Do you offer facial treatments?",
  "status": "pending"
}

🧾 Supervisor Respond
POST /supervisor/respond


Response:

{
  "status": "resolved",
  "id": "d66c36e8-f495-4184-8159-98f671f66385",
  "answer": "Yes, we offer premium facial treatments with organic products."
}

🛠️ Technologies Used

Backend: FastAPI (Python)

Frontend: React + Vite

Speech Recognition: Vosk (Offline STT)

Text-to-Speech: gTTS

Storage: JSON

Styling: Inline CSS

Runtime: Python 3.10+, Node.js

🏁 Project Status

✅ Fully functional prototype
🧩 Includes voice interaction and learning logic
💡 Demonstrates backend–frontend integration + AI memory system

👨‍💻 Author

ROHITH T R
📅 October 2025
🎓 Project: Frontdesk AI (Supervisor Assignment)