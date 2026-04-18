import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("Too short");

  useEffect(() => {
    const len = text.length;
    if (len < 10) setStatus("Too short");
    else if (len <= 20) setStatus("Good");
    else setStatus("Too long");
  }, [text]);

  const handleChange = (e) => {
    if (e.target.value.length <= 30) setText(e.target.value);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Character Counter</h2>
      <input value={text} onChange={handleChange} placeholder="Start typing..." />
      <p>Characters: {text.length} / 30</p>
      <p>Status: {status}</p>
    </div>
  );
}

export default App;