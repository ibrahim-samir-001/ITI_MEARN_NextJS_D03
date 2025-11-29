import Link from "next/link";

export default function NotFound() {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h2 className="h4 mb-3 text-dark fw-bold">Page Not Found</h2>
        <p
          className="text-muted mb-4"
          style={{ maxWidth: "400px", margin: "0 auto" }}
        >
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link href="/" className="btn btn-primary px-4 py-2">
          Return Home
        </Link>
      </div>
    </div>
  );
}
