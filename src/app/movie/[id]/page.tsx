import { fetchMovieDetails } from "../../../services/tmdb";
import Header from "../../../components/layout/Header";
import Link from "next/link";
type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetail({ params }: PageProps) {
  const { id } = await params;

  try {
    const movie = await fetchMovieDetails(id);

    const poster = movie.poster_path
      ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE}${movie.poster_path}`
      : "https://via.placeholder.com/300x450?text=No+Image";

    return (
    <div>
        <Header />
          <br /><br /><br />
      <br />
      <div className="container mt-4">
        <div className="row">
          {/* LEFT: POSTER */}
          <div className="col-md-3">
            <img
              src={poster}
              className="img-fluid rounded w-100"
              alt={movie.title}
            />
          </div>

          {/* RIGHT: DETAILS */}
          <div className="col-md-8">
            <h2>{movie.title}</h2>

            <p className="text-warning">⭐ {movie.vote_average}</p>

            <p>
              <strong>Release Date:</strong> {movie.release_date}
            </p>

            <h5>Genres:</h5>
            <p>
              {movie.genres?.map((g: any) => (
                <span key={g.id} className="badge bg-secondary me-2">
                  {g.name}
                </span>
              ))}
            </p>

            <h5>Overview</h5>
            <p>{movie.overview}</p>

            <Link href="/" className="btn btn-dark mt-3">
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
    );
  } catch {
    return (
      <div className="container mt-4">
        <h1>❌ Movie not found</h1>
        <p>ID: {id}</p>
      </div>
    );
  }
}
