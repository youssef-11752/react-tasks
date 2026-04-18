import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const validate = (value) => {
    if (value === "") return "Task cannot be empty!";
    if (value.length < 3) return "At least 3 characters!";
    return "";
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setInput(val);
    setError(validate(val));
  };

  const addTask = () => {
    setTasks([...tasks, input.trim()]);
    setInput("");
    setError("Task cannot be empty!");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const isDisabled = error !== "" || input === "";

  return (
    <div style={{ padding: 20 }}>
      <h2>To-Do List</h2>
      <input value={input} onChange={handleChange} placeholder="Add a task..." />
      <button onClick={addTask} disabled={isDisabled}>Add</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>Total: {tasks.length} tasks</p>
      <ul>
        {tasks.map((task, i) => (
          <li key={i}>
            {task}
            <button onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

