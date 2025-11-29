"use client";
import { ABeeZee } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import NavBar from "@/components/navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { AuthProvider } from "@/app/_context/AuthContext";

const myFont = ABeeZee({
  subsets: ["latin"],
  weight: "400",
});

export default function RootLayout({ children }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle");
  }, []);

  return (
    // Add suppressHydrationWarning to ignore attributes injected by extensions/VS Code
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning={true}
    >
      <body className={`${myFont.className} d-flex flex-column min-vh-100`}>
        <AuthProvider>
          <NavBar />
          <main className="container mt-4 main-content flex-grow-1">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
