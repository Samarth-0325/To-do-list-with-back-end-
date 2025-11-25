import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // ✅ Fetch all todos when app starts
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err);
    }
  };

  // ✅ Add new todo
  const addTodo = async () => {
    if (!task.trim()) return;
    try {
      await axios.post("http://localhost:5000/api/todos", { task });
      setTask("");
      fetchTodos(); // refresh list
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // ✅ Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>📝 To-Do List</h1>

      <div>
        <input
          type="text"
          placeholder="Enter new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: "10px 20px",
            marginLeft: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "30px" }}>
        {todos.map((todo) => (
          <li
            key={todo._id}
            style={{
              margin: "10px auto",
              width: "300px",
              padding: "10px",
              backgroundColor: "#f8f9fa",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            {todo.task}
            <button
              onClick={() => deleteTodo(todo._id)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
