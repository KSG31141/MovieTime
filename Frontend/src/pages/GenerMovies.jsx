// src/pages/GenreMovies.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const GenreMovies = () => {
  const { genreId } = useParams();
  const [movies, setMovies] = useState([]);

  const genreIdOnly = genreId.split("-")[0]; // Extract numeric ID

  useEffect(() => {
    const fetchMoviesByGenre = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&with_genres=${genreIdOnly}`
      );
      const data = await res.json();
      setMovies(data.results || []);
    };

    fetchMoviesByGenre();
  }, [genreIdOnly]);

  return (
    <div className="p-4 max-w-6xl mx-auto text-white">
      <h2 className="text-3xl font-bold mb-6 capitalize">
        Movies in genre: {genreId.split("-")[1]?.replaceAll("%20", " ")}
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {movies.map((movie) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className="bg-[#1c1c1c] p-2 rounded hover:scale-105 transition-transform"
          >
            {movie.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="rounded w-full h-[250px] object-cover"
              />
            ) : (
              <div className="bg-gray-600 h-[250px] flex items-center justify-center text-sm">
                No Image
              </div>
            )}
            <p className="mt-2 text-center font-semibold">{movie.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GenreMovies;
