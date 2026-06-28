import { useEffect, useState } from "react";
import {
  getTodos,
  deleteTodo,
  toggleTodo,
} from "../services/todoService";

function TodoList({ setEditTodo, todos, setTodos }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const unsubscribe = getTodos((data) => {
      setTodos(data);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

            <h4 className="mb-0">
              Your Todos ({todos.length})
            </h4>

            <input
              type="text"
              className="form-control"
              style={{ maxWidth: "300px" }}
              placeholder="🔍 Search Todo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="d-flex gap-2 mt-3 flex-wrap">
            <button
              className={`btn ${
                filter === "All"
                  ? "btn-dark"
                  : "btn-outline-dark"
              }`}
              onClick={() => setFilter("All")}
            >
              All
            </button>

            <button
              className={`btn ${
                filter === "Completed"
                  ? "btn-success"
                  : "btn-outline-success"
              }`}
              onClick={() => setFilter("Completed")}
            >
              Completed
            </button>

            <button
              className={`btn ${
                filter === "Pending"
                  ? "btn-warning"
                  : "btn-outline-warning"
              }`}
              onClick={() => setFilter("Pending")}
            >
              Pending
            </button>
          </div>
        </div>
      </div>

      {/* Todo List */}

      {todos.length === 0 ? (
        <div className="alert alert-info text-center">
          No Todos Found 😔
        </div>
      ) : (
        todos
          .filter((todo) =>
            todo.title
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .filter((todo) => {
            if (filter === "Completed") return todo.completed;
            if (filter === "Pending") return !todo.completed;
            return true;
          })
          .map((todo) => (
            <div
              key={todo.id}
              className="card border-0 shadow-lg mb-4 rounded-4"
            >
              <div className="card-body">

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() =>
                      toggleTodo(todo.id, todo.completed)
                    }
                  />

                  <label
                    className="form-check-label fs-5 fw-bold"
                    style={{
                      textDecoration: todo.completed
                        ? "line-through"
                        : "none",
                    }}
                  >
                    {todo.title}
                  </label>
                </div>

                <p className="text-muted">
                  {todo.description}
                </p>

                <div className="d-flex flex-wrap gap-2 mb-3">

                  <span
                    className={`badge ${
                      todo.completed
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {todo.completed
                      ? "✅ Completed"
                      : "⏳ Pending"}
                  </span>

                  <span
                    className={`badge ${
                      todo.priority === "High"
                        ? "bg-danger"
                        : todo.priority === "Medium"
                        ? "bg-warning text-dark"
                        : "bg-success"
                    }`}
                  >
                    {todo.priority}
                  </span>

                  <span className="badge bg-info text-dark">
                    📅 {todo.dueDate}
                  </span>

                </div>

                <div className="d-flex justify-content-end gap-2">

                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() => setEditTodo(todo)}
                  >
                    ✏ Edit
                  </button>

                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>
            </div>
          ))
      )}
    </div>
  );
}

export default TodoList;