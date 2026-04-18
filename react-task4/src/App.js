import { useState, useEffect } from "react";

const ALL_ITEMS = [
  "iPhone 15", "MacBook Air", "Samsung Galaxy",
  "AirPods Pro", "iPad Pro", "Google",
  "Dell XPS", "Apple Watch", "Nintendo"
];

function App() {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(ALL_ITEMS);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFiltered(
        ALL_ITEMS.filter((item) =>
          item.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Search</h2>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {filtered.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;