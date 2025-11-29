import React from "react";

export default function Home() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4 fw-bold mb-3 text-primary">
        Welcome to NextApp
      </h1>
      <p className="lead text-muted mb-5">
        A professional full-stack application built with Next.js 16, React 19,
        and MongoDB.
      </p>

      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
          <div className="card h-100 p-4 border-0 shadow-sm">
            <h3>📝 Manage Todos</h3>
            <p className="text-muted">
              Create, track, and complete your tasks efficiently.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 p-4 border-0 shadow-sm">
            <h3>🔐 Secure Auth</h3>
            <p className="text-muted">
              Authentication powered by JWT and Bcrypt.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 p-4 border-0 shadow-sm">
            <h3>⚡ Fast Rendering</h3>
            <p className="text-muted">
              Experience SSR, CSR, and ISR in action.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
