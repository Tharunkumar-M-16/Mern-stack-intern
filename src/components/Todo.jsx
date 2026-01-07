import { useState } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!task) return;
    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div className="card">
       <h3 className="card-title">Todo List</h3>
       <hr className="divider" />

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTodo}>Add</button>

       <ul className="todo-list">
          {todos.map((t, i) => (
             <li key={i}>{t}</li>
            ))}
       </ul>

    </div>
  );
}
