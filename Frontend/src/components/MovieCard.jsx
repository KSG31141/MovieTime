import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie, onRemove }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const id = movie.movieId || movie.id;
    if (id) {
      navigate(`/movie/${id}`);
    }
  };

  const posterPath = movie.posterPath || movie.poster_path;
  const imageUrl = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";

  return (
    <div
      onClick={handleClick}
      className="w-[160px] sm:w-[180px] md:w-[200px] hover:scale-105 transition-transform duration-200 relative bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer"
    >
      <img
        src={imageUrl}
        alt={movie.title || "No Title"}
        className="w-full h-[300px] object-cover rounded-t-lg"
        loading="lazy"
      />

      <div className="p-2">
        <div className="text-white text-sm font-medium line-clamp-2">
          {movie.title}
        </div>

        {onRemove && (
          <button
            className="mt-2 w-full bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs"
            onClick={(e) => {
              e.stopPropagation(); // Prevent click from bubbling to parent
              onRemove(movie.movieId || movie.id);
            }}
          >
            Remove from Watchlist
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
