import Link from "next/link";

export default function MovieCard({ movie }) {
  const poster = movie.poster_path
    ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="col-md-3 mb-4">
      <Link href={`/movie/${movie.id}`} className="text-decoration-none text-dark">
        <div className="card shadow-sm h-100">
          <img src={poster} className="card-img-top" alt={movie.title} />

          <div className="card-body">
            <h5>{movie.title}</h5>
            <p>Release: {movie.release_date}</p>
            <p>⭐ {movie.vote_average}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}
