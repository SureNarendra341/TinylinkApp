import { useState } from "react";
import { API_BASE } from "../api/api";

export default function LinkForm({ onSuccess }) {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!url || !code) return setError("URL and code are required");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/links`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, code }),
      });
      const data = await res.json();
      if (res.status >= 400) setError(data.error);
      else {
        setUrl("");
        setCode("");
        onSuccess(data);
      }
    } catch (err) {
      setError(err ,"Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="link-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter long URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter custom code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Shorten"}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
