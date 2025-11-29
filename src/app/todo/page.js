"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
export default function TodoList() {
  const [alltodos, setAlltodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);

  const fetchTodos = () => {
    if (!token) return;

    fetch("/api/todos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 401) throw new Error("Unauthorized");
        return res.json();
      })
      .then((todos) => {
        setAlltodos(todos.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (token) fetchTodos();
    else setLoading(false);
  }, [token]);

  const initiateDelete = (id) => {
    setTodoToDelete(id);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    if (!todoToDelete) return;

    try {
      const res = await fetch(`/api/todos/${todoToDelete}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setAlltodos(alltodos.filter((t) => t._id !== todoToDelete));
      }
    } catch (error) {
      console.error("Error deleting:", error);
    } finally {
      // Close modal and reset state
      setShowModal(false);
      setTodoToDelete(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return "bg-success";
      case "in progress":
        return "bg-primary";
      default:
        return "bg-secondary";
    }
  };

  if (loading) return <div className="text-center mt-5">Loading tasks...</div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold mb-0 text-dark">My Tasks</h1>
          <p className="text-muted">Manage your daily goals</p>
        </div>
        <Link href="/todo/add">
          <button className="btn btn-primary shadow-sm">+ Add New Task</button>
        </Link>
      </div>

      <div className="row g-4">
        {alltodos.map((todo) => (
          <div key={todo._id} className="col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span
                    className={`badge rounded-pill ${getStatusBadge(
                      todo.status
                    )} text-uppercase`}
                  >
                    {todo.status}
                  </span>
                </div>

                <h5
                  className="card-title fw-bold text-dark text-truncate mb-3"
                  title={todo.title}
                >
                  {todo.title}
                </h5>

                <div className="mt-auto d-flex gap-2">
                  <Link
                    href={`/todo/${todo._id}`}
                    className="btn btn-sm btn-outline-primary flex-grow-1"
                  >
                    View
                  </Link>
                  <Link
                    href={`/todo/${todo._id}/edit`}
                    className="btn btn-sm btn-outline-secondary flex-grow-1"
                  >
                    Edit
                  </Link>
                  {/* Updated Delete Button Logic */}
                  <button
                    onClick={() => initiateDelete(todo._id)}
                    className="btn btn-sm btn-outline-danger"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {alltodos.length === 0 && (
          <div className="col-12 text-center py-5">
            <h3 className="text-muted">No tasks found.</h3>
            <p>Get started by adding a new task above!</p>
          </div>
        )}
      </div>

      {/* Render the Modal */}
      <DeleteConfirmationModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmDelete}
        title="Delete Task?"
        message="Are you sure you want to remove this task? You cannot undo this action."
      />
    </div>
  );
}
