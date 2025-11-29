"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/app/_context/AuthContext";

export default function EditTodo() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();

  const [todo, setTodo] = useState({
    title: "",
    description: "",
    status: "todo",
  });
  const [loading, setLoading] = useState(true);

  // Fetch existing data
  useEffect(() => {
    if (!token) return;

    fetch(`/api/todos/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        // Populate state including description
        setTodo({
          title: data.title,
          description: data.description || "", // Handle missing description
          status: data.status,
        });
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(todo),
      });

      if (res.ok) {
        router.push("/todo");
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold mb-4 text-primary">Edit Task</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">
                  Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={todo.title}
                  onChange={(e) => setTodo({ ...todo, title: e.target.value })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">
                  Description
                </label>
                <textarea
                  className="form-control"
                  rows="3"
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
                  Update Task
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
