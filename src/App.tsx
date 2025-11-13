import { useEffect, useState } from "react";
import axios from "axios";

type Doc = { id: string; title: string; lat: number; lon: number };

// NEW: decide API base from env (Amplify) or localhost (dev)
const API_BASE =
  import.meta.env.VITE_API_BASE || "http://localhost:8000";

export default function App() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      // 👇 CHANGED: use API_BASE instead of "/api"
      const res = await axios.get(`${API_BASE}/search`, {
        params: { q: query },
      });
      setItems(res.data.items);
    } catch (e: any) {
      setError(e?.message ?? "Request failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSearch("");
  }, []);

  return (
    <div
      style={{
        maxWidth: 820,
        margin: "40px auto",
        fontFamily: "Inter, system-ui, Arial",
      }}
    >
      <h1>Mini Fullstack App</h1>
      <p style={{ color: "#555" }}>
        Tiny demo: React → FastAPI `/search` with mock geodocs.
      </p>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search: mine, safety, drill..."
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ddd",
          }}
        />
        <button
          onClick={() => runSearch(q)}
          style={{ padding: "10px 16px", borderRadius: 8 }}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && (
        <div style={{ marginTop: 12, color: "crimson" }}>Error: {error}</div>
      )}

      <div style={{ marginTop: 16 }}>
        {items.length === 0 ? <em>No results</em> : null}
        {items.map((d) => (
          <div
            key={d.id}
            style={{
              padding: 12,
              border: "1px solid #eee",
              borderRadius: 8,
              marginTop: 8,
            }}
          >
            <strong>{d.title}</strong>
            <div style={{ fontSize: 12, color: "#666" }}>
              {d.id} — lat {d.lat}, lon {d.lon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
