"use client";

export default function Error({ reset }: any) {
  return (
    <div className="container mt-5 text-center">
      <h2 className="text-danger">Movie failed to load 🎬</h2>
      <button className="btn btn-dark mt-3" onClick={() => reset()}>
        Retry
      </button>
    </div>
  );
}
