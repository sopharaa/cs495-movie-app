import { fetchMovies } from "../services/tmdb";
import MovieCard from "../components/movie/MovieCard";
import Header from "../components/layout/Header";
export default async function Home() {
  const movies = await fetchMovies();

  return (
    <div>
      <Header />
      <br /><br /><br />
      <br />
      <div className="container">
        <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
          {movies.map((movie: any) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
