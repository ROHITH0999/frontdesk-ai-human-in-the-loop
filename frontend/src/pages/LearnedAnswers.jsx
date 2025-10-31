import { useEffect, useState } from "react";

export default function LearnedAnswers() {
  const [kb, setKb] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setKb(null);
    setErr(null);
    fetch("http://127.0.0.1:8000/shared/knowledge_base.json")
      .then(async (res) => {
        if (!res.ok) {
          const t = await res.text().catch(() => "");
          throw new Error(`${res.status} ${res.statusText} ${t}`);
        }
        return res.json();
      })
      .then((obj) => {
        const items = Object.entries(obj || {}).map(([q, a], i) => ({
          id: i,
          question: q,
          answer: a,
        }));
        setKb(items);
      })
      .catch((e) => {
        console.error("Failed to load KB:", e);
        setErr(e.message || "Failed to fetch KB");
        setKb([]);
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
        Learned Answers
      </h2>

      {err && (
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
          Error: {err}
        </div>
      )}

      {kb === null ? (
        <p style={{ color: "#6b7280" }}>Loading…</p>
      ) : kb.length === 0 ? (
        <p style={{ color: "#6b7280", fontStyle: "italic" }}>
          No learned answers yet.
        </p>
      ) : (
        <div>
          {kb.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "12px",
              }}
            >
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#4338ca",
                  fontWeight: "500",
                }}
              >
                {item.question}
              </p>
              <p style={{ color: "#374151", marginTop: "6px" }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
