import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="container text-center py-5"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        className="mb-3"
        style={{
          fontSize: "48px",
          fontWeight: "800",
          fontFamily: "var(--font-heading)",
        }}
      >
        404 — Page Not Found
      </h1>
      <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="btn-premium-primary">
        <i className="bi bi-arrow-left" aria-hidden="true"></i> Back to Home
      </Link>
    </div>
  );
}
