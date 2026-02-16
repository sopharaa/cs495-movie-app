"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <h1 className="text-danger mb-3">❌ Something went wrong</h1>

      <p className="text-muted mb-4">
        {error.message || "Unexpected error occurred"}
      </p>

      <button className="btn btn-dark" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
