import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  deleteTodo,
  toggleComplete,
}) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-text">No tasks available</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))
      )}
    </div>
  );
}