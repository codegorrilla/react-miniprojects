import { searchMovies } from "../api/tmdb.js";
import React, { useActionState } from "react";

const MovieSearch = () => {
  const [movies, searchAction, isPending] = useActionState(
    async (previousState, formData) => {
      const query = formData.get("query");
      if (!query) {
        return { error: "Search query is required" };
      }
      return await searchMovies(query);
    },
    [],
  );
  return (
    <div className="app-container">
      <form action={searchAction} className="search-form">
        <input
          type="text"
          name="query"
          placeholder="Search movie..."
          required
        />
        <button type="submit" disabled={isPending}>
          {isPending ? "Searching..." : "Search"}
        </button>
      </form>

      <div className="movie-list">
        {movies.map((movie) => (
          <article key={movie.id} className="movie-card">
            {movie.poster && (
              <img
                src={movie.poster}
                alt={`${movie.title} Poster`}
                className="movie-poster"
              />
            )}
            <div className="movie-info">
              <h2 className="movie-title">{movie.title}</h2>
              <span className="movie-lang">{movie.language}</span>
              <span className="movie-rating">★{movie.rating}</span>
              <span className="movie-runtime">{movie.runtime}</span>
              <p className="movie-genre">{movie.genres}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default MovieSearch;
