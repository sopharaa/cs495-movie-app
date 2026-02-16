import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

// Fetch popular movies or search movies
export const fetchMovies = async (query = "") => {
  const endpoint = query ? "/search/movie" : "/movie/popular";

  const res = await axios.get(`${BASE_URL}${endpoint}`, {
    params: {
      api_key: API_KEY,
      query,
    },
  });

  return res.data.results;
};

// Fetch movie detail by ID
export const fetchMovieDetails = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}`, {
    params: {
      api_key: API_KEY,
    },
  });

  return res.data;
};
