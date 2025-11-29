import Image from "next/image";
import React from "react";

export const metadata = {
  title: "About Page",
};

export default function About() {
  return (
    <div className="container py-5 text-center">
      <h1 className="fw-bold text-primary mb-4">About Us</h1>
      <div className="d-flex justify-content-center">
        <Image
          src="https://images.unsplash.com/photo-1763142275498-c87a9acb57ec?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          width={600}
          height={400}
          alt="flower image"
          className="img-fluid rounded shadow-sm"
          priority={true}
          style={{ height: "auto" }}
        />
      </div>
    </div>
  );
}
