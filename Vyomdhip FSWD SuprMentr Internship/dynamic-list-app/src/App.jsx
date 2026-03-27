import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Add Task
  const addTask = () => {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input.trim(),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInput("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <div className = "container">
      <h1> Task Manager </h1>
      <p className = "subtitle"> Add and remove tasks dynamically </p>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className = "add-btn" onClick = {addTask}>
          Add
        </button>
      </div>

      <div className = "task-list">
        {tasks.length === 0 ? (
          <p className = "empty-msg"> No tasks yet. Add one! </p>
        ) : (
          tasks.map((task) => (
            <div className = "task-item" key = {task.id}>
              <span className = "task-text"> {task.text} </span>
              <button
                className = "delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;