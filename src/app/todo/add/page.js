"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/app/_context/AuthContext";

export default function AddTodo() {
  const router = useRouter();
  const { token } = useAuth();
  const [todo, setTodo] = useState({
    title: "",
    description: "",
    status: "todo",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setError("");

    if (!token) {
      setError("You must be logged in to create a task.");
      return;
    }

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(todo),
      });

      if (res.ok) {
        router.push("/todo");
      } else {
        const data = await res.json();
        setError(data.message || "Failed to create task");
      }
    } catch (error) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold mb-4 text-primary">
              Add New Task
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">
                  Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Title (3-20 chars)"
                  value={todo.title}
                  onChange={(e) => setTodo({ ...todo, title: e.target.value })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">
                  Description <small>(Optional)</small>
                </label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Add details (max 500 chars)"
                  maxLength={500}
                  value={todo.description}
                  onChange={(e) =>
                    setTodo({ ...todo, description: e.target.value })
                  }
                />
                <div className="form-text text-end">
                  {todo.description.length}/500
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold text-muted">
                  Status
                </label>
                <select
                  className="form-select"
                  value={todo.status}
                  onChange={(e) => setTodo({ ...todo, status: e.target.value })}
                >
                  <option value="todo">Todo</option>
                  <option value="in progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="d-flex justify-content-between">
                <Link href="/todo" className="btn btn-outline-secondary">
                  Cancel
                </Link>
                <button type="submit" className="btn btn-primary px-4">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
