import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-top py-4 mt-auto">
      <div className="container text-center text-muted">
        <p className="mb-1">
          &copy; {new Date().getFullYear()} NextApp Inc. All rights reserved.
        </p>
        <small>Built with Next.js 16 & Bootstrap 5</small>
      </div>
    </footer>
  );
}
