import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import PendingRequests from "./pages/Requests";
import LearnedAnswers from "./pages/LearnedAnswers";
import SupervisorDashboard from "./pages/SupervisorDashboard";

function App() {
  const [requests, setRequests] = useState([
    { id: 1, question: "What are your salon hours?", status: "pending" },
    { id: 2, question: "Do you accept walk-ins?", status: "pending" },
  ]);

  const [knowledge, setKnowledge] = useState([]);

  const handleAnswer = (requestId, answer) => {
    const request = requests.find((r) => r.id === requestId);
    if (!request) return;

    // Move to knowledge base
    setKnowledge([
      ...knowledge,
      { question: request.question, answer },
    ]);

    // Remove from pending
    setRequests(requests.filter((r) => r.id !== requestId));

    console.log(`✅ Responded: "${request.question}" → ${answer}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #f9fafb, #e5e7eb)",
        color: "#1f2937",
      }}
    >
      <Navbar />

      <main
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "48px 24px",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            border: "1px solid #f3f4f6",
            padding: "32px",
          }}
        >
          <Routes>
            <Route
              path="/dashboard"
              element={
                <SupervisorDashboard
                  onAnswer={handleAnswer}
                  requests={requests}
                />
              }
            />
            <Route path="/" element={<PendingRequests requests={requests} />} />
            <Route
              path="/learned"
              element={<LearnedAnswers knowledge={knowledge} />}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
