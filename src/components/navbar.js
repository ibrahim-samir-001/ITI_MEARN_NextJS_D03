"use client";
import Link from "next/link";
import React from "react";
import { useAuth } from "@/app/_context/AuthContext";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  // Helper to handle active state styling
  const isActive = (path) =>
    pathname === path ? "active fw-bold text-primary" : "";

  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand fw-bold text-primary fs-4" href="/">
          NextApp
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} href="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/products")}`}
                href="/products"
              >
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/todo")}`} href="/todo">
                Todo
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/about")}`} href="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/contact")}`}
                href="/contact"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Auth Buttons */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-3">
            {user ? (
              <>
                <li className="nav-item d-flex align-items-center">
                  <span
                    className="nav-link text-dark fw-semibold"
                    style={{ cursor: "default" }}
                  >
                    Hi, {user.name}
                  </span>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-outline-danger btn-sm px-3 fw-bold"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    className={`nav-link ${isActive("/login")}`}
                    href="/login"
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="btn btn-primary text-white btn-sm px-4 fw-bold shadow-sm"
                    href="/signup"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
