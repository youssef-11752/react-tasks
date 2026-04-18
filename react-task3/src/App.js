import { useState } from "react";

function UserForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!age || isNaN(age) || Number(age) <= 18)
      newErrors.age = "Age must be a number > 18";
    return newErrors;
  };

  const handleSubmit = () => {
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSubmit({ name, age: Number(age) });
      setName("");
      setAge("");
      setErrors({});
    }
  };

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" type="number" />
      {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

function App() {
  const [users, setUsers] = useState([]);

  const handleAddUser = (newUser) => {
    setUsers([...users, newUser]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add User</h2>
      <UserForm onSubmit={handleAddUser} />
      <h3>Users:</h3>
      {users.map((user, i) => (
        <p key={i}>{user.name} — Age {user.age}</p>
      ))}
    </div>
  );
}

export default App;