const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const headers = {
  accept: "application/json",
  Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
};

export async function fetchMovieDetails(movieId) {
  const res = await fetch(`${BASE_URL}/movie/${movieId}`, { headers });

  if (!res.ok) throw new Error("Failed to fetch movie details");

  const data = await res.json();

  return {
    id: data.id,
    title: data.title,
    language: data.original_language,
    poster: data.poster_path ? `${IMAGE_BASE_URL}${data.poster_path}` : null,
    rating: data.vote_average ? data.vote_average.toFixed(1) : "N/A",
    runtime: data.runtime ? `${data.runtime}min` : "N/A",
    genres: data.genres?.map((g) => g.name).join(", ") || "N/A",
  };
}

export async function searchMovies(query) {
  const res = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`,
    { headers },
  );

  if (!res.ok) throw new Error("Failed to search movies");

  const data = await res.json();

  //Resolve details for each result to include runtime
  const detailedMovies = await Promise.all(
    data.results.slice(0, 10).map((m) => fetchMovieDetails(m.id)),
  );

  return detailedMovies;
}
