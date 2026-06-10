import React from "react";

export default function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
}) {
  return (
    <div className="todo-item">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.text}
      </span>

      <div className="actions">
        <button
          className="complete-btn"
          onClick={() => toggleComplete(todo.id)}
        >
          ✔
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          🗑
        </button>
      </div>
    </div>
  );
}