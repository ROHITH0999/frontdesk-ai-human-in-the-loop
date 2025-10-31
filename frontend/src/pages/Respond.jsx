import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Respond() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const submitAnswer = async () => {
    setLoading(true);
    try {
      await axios.post(`http://127.0.0.1:8000/supervisor/respond`, null, {
        params: { request_id: id, answer },
      });
      alert("✅ Response submitted successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to submit response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          fontSize: "1.25rem",
          fontWeight: "600",
          marginBottom: "1rem",
        }}
      >
        Respond to Request
      </h2>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
        rows={4}
        style={{
          width: "100%",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          padding: "12px",
          marginBottom: "16px",
          fontFamily: "inherit",
          outline: "none",
        }}
      />

      <button
        onClick={submitAnswer}
        disabled={loading}
        style={{
          padding: "10px 20px",
          borderRadius: "8px",
          color: "white",
          fontWeight: "500",
          border: "none",
          backgroundColor: loading ? "#9ca3af" : "#2563eb",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Submitting..." : "Submit Response"}
      </button>
    </div>
  );
}
