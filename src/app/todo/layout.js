"use client";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function TodoLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
