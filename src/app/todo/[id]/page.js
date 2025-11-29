"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/app/_context/AuthContext";

export default function ToDoDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    fetch(`/api/todos/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setTodo(data);
        setLoading(false);
      })
      .catch((err) => setLoading(false));
  }, [id, token]);

  if (loading)
    return <div className="text-center mt-5">Loading details...</div>;
  if (!todo) return <div className="text-center mt-5">Todo not found</div>;

  return (
    <div
      className="card shadow-sm border-0 mt-4 mx-auto"
      style={{ maxWidth: "600px" }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="badge bg-secondary text-uppercase">
            {todo.status}
          </span>
          <small className="text-muted">
            Created: {new Date(todo.createdAt).toLocaleDateString()}
          </small>
        </div>

        <h2 className="card-title text-primary fw-bold mb-3">{todo.title}</h2>

        {todo.description ? (
          <div className="alert alert-light border">
            <h6 className="fw-bold text-muted">Description:</h6>
            <p className="mb-0 text-dark" style={{ whiteSpace: "pre-wrap" }}>
              {todo.description}
            </p>
          </div>
        ) : (
          <p className="text-muted fst-italic">No description provided.</p>
        )}

        <hr />

        <div className="d-flex justify-content-between mt-4">
          <Link href="/todo" className="btn btn-outline-primary">
            Back to List
          </Link>
          <Link href={`/todo/${id}/edit`} className="btn btn-outline-secondary">
            Edit Task
          </Link>
        </div>
      </div>
    </div>
  );
}
