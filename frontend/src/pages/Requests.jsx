import { useEffect, useState } from "react";

export default function PendingRequests() {
  const [requests, setRequests] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setRequests(null);
    setError(null);
    fetch("http://127.0.0.1:8000/supervisor/pending")
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`${res.status} ${res.statusText} ${text}`);
        }
        return res.json();
      })
      .then((data) => setRequests(data))
      .catch((err) => {
        console.error("Failed to load pending requests:", err);
        setError(err.message || "Failed to fetch");
        setRequests([]); // keep UI stable
      });
  }, []);

  return (
    <div>
      <h2
        style={{
          fontSize: "1.25rem",
          fontWeight: "600",
          marginBottom: "1.5rem",
          color: "#1f2937",
        }}
      >
        Pending Help Requests
      </h2>

      {error && (
        <div
          style={{
            marginBottom: "1rem",
            padding: "0.75rem",
            backgroundColor: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#b91c1c",
            borderRadius: "8px",
          }}
        >
          Error loading requests: {error}
        </div>
      )}

      {requests === null ? (
        <p style={{ color: "#6b7280" }}>Loading…</p>
      ) : requests.length === 0 ? (
        <p style={{ color: "#6b7280", fontStyle: "italic" }}>
          No pending requests 🎉
        </p>
      ) : (
        <div>
          {requests.map((req) => (
            <div
              key={req.id}
              style={{
                backgroundColor: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "16px",
                marginBottom: "16px",
                transition: "box-shadow 0.2s",
              }}
            >
              <p style={{ color: "#1f2937", fontWeight: "500" }}>
                <span style={{ color: "#4f46e5" }}>Caller {req.caller_id}</span>:{" "}
                {req.question}
              </p>
              <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
                <button
                  onClick={async () => {
                    const answer = prompt("Enter your answer:");
                    if (!answer) return;
                    try {
                      const url = `http://127.0.0.1:8000/supervisor/respond?request_id=${req.id}&answer=${encodeURIComponent(
                        answer
                      )}`;
                      const res = await fetch(url, { method: "POST" });
                      if (!res.ok) {
                        const t = await res.text();
                        throw new Error(`${res.status} ${t}`);
                      }
                      alert("Response submitted");
                      setRequests((prev) => prev.filter((r) => r.id !== req.id));
                    } catch (err) {
                      console.error(err);
                      alert("Failed to submit response: " + err.message);
                    }
                  }}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: "#4f46e5",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                  }}
                >
                  Respond
                </button>
                <button
                  onClick={() => alert(JSON.stringify(req, null, 2))}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#f3f4f6",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                  }}
                >
                  Inspect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
