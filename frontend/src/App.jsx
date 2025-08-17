import axios from "axios";
import { useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

export default function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShortUrl("");
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/api/shorten/`, {
        original_url: originalUrl,
        custom_code: customCode || undefined,
      });
      setShortUrl(res.data.short_url);
      setHistory([res.data, ...history]);
      setOriginalUrl("");
      setCustomCode("");
    } catch (err) {
      setError(err?.response?.data?.error || "Error shortening URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit} className="card">
        <label>Original URL</label>
        <input
          type="url"
          placeholder="https://example.com/very/long/link"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          required
        />
        <label>Custom code (optional)</label>
        <input
          type="text"
          placeholder="e.g. myAlias123"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
          maxLength={10}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Shortening…" : "Shorten"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {shortUrl && (
        <div className="result">
          <h3>Your Shortened URL</h3>
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}

      {history.length > 0 && (
        <div className="history card">
          <h3>Recent Links (this session)</h3>
          <ul>
            {history.map((item) => (
              <li key={item.id}>
                <div className="row">
                  <span className="code">{item.short_code}</span>
                  <a href={item.short_url} target="_blank" rel="noreferrer">
                    {item.short_url}
                  </a>
                </div>
                <div className="row small">
                  <span>{new Date(item.created_at).toLocaleString()}</span>
                  <span>{item.clicks} clicks</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
