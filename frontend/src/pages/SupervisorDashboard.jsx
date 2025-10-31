import { useState, useEffect } from "react";

export default function SupervisorDashboard() {
  const [activeTab, setActiveTab] = useState("pending");
  const [pending, setPending] = useState([]);
  const [learned, setLearned] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeTab === "pending") fetchPending();
    else fetchLearned();
  }, [activeTab]);

  async function fetchPending() {
    setLoading(true);
    const res = await fetch("http://127.0.0.1:8000/supervisor/pending");
    const data = await res.json();
    setPending(data);
    setLoading(false);
  }

  async function fetchLearned() {
    setLoading(true);
    const res = await fetch("http://127.0.0.1:8000/shared/knowledge_base.json");
    const data = await res.json();
    setLearned(data);
    setLoading(false);
  }

  const baseButton = {
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "0.875rem",
    fontWeight: "500",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
  };

  const activeButton = {
    ...baseButton,
    backgroundColor: "#4f46e5",
    color: "white",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    border: "none",
  };

  const inactiveButton = {
    ...baseButton,
    backgroundColor: "white",
    color: "#374151",
  };

  return (
    <div style={{ minHeight: "100vh", padding: "40px 24px" }}>
      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
        }}
      >
        <h1 style={{ fontSize: "1.875rem", fontWeight: "700", color: "#1f2937" }}>
          Frontdesk Supervisor
        </h1>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => setActiveTab("pending")}
            style={
              activeTab === "pending"
                ? activeButton
                : {
                    ...inactiveButton,
                    backgroundColor: "#ffffff",
                  }
            }
          >
            Pending Requests
          </button>
          <button
            onClick={() => setActiveTab("learned")}
            style={
              activeTab === "learned"
                ? activeButton
                : {
                    ...inactiveButton,
                    backgroundColor: "#ffffff",
                  }
            }
          >
            Learned Answers
          </button>
        </div>
      </header>

      {/* Main Content */}
      {loading ? (
        <div style={{ color: "#6b7280", animation: "pulse 2s infinite" }}>
          Loading...
        </div>
      ) : activeTab === "pending" ? (
        pending.length > 0 ? (
          <div
            style={{
              display: "grid",
              gap: "16px",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            }}
          >
            {pending.map((req) => (
              <div
                key={req.id}
                style={{
                  backgroundColor: "#ffffff",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  transition: "box-shadow 0.2s",
                }}
              >
                <h3
                  style={{
                    fontWeight: "600",
                    fontSize: "1.125rem",
                    marginBottom: "8px",
                    color: "#1f2937",
                  }}
                >
                  {req.question}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", marginBottom: "12px" }}>
                  Caller ID: {req.caller_id}
                </p>
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 10px",
                    fontSize: "0.75rem",
                    backgroundColor: "#fef9c3",
                    color: "#a16207",
                    borderRadius: "9999px",
                  }}
                >
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ color: "#6b7280", fontStyle: "italic" }}>
            No pending requests 🎉
          </div>
        )
      ) : learned.length > 0 ? (
        <div
          style={{
            display: "grid",
            gap: "16px",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {learned.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "#ffffff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "box-shadow 0.2s",
              }}
            >
              <h3
                style={{
                  fontWeight: "600",
                  fontSize: "1.125rem",
                  marginBottom: "8px",
                  color: "#1f2937",
                }}
              >
                Q: {item.question}
              </h3>
              <p style={{ color: "#4b5563", fontSize: "0.9rem" }}>
                A: {item.answer}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ color: "#6b7280", fontStyle: "italic" }}>
          No learned answers yet.
        </div>
      )}
    </div>
  );
}
