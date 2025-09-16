import React, { useEffect, useState } from "react";
import { getWatchlist, removeFromWatchlist } from "../api/watchlistApi";
import MovieCard from "../components/MovieCard";

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const { data } = await getWatchlist();
        setWatchlist(data);
      } catch (err) {
        console.error("🚨 Error fetching watchlist:", err);
      }
    };

    fetchWatchlist();
  }, []);

  const handleRemove = async (movieId) => {
  try {
    await removeFromWatchlist(movieId);
    setWatchlist((prev) =>
      prev.filter((movie) => (movie.movieId || movie.id) !== movieId)
    );
  } catch (err) {
    console.error("❌ Failed to remove from watchlist:", err);
  }
};

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-white">My Watchlist</h2>
      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {watchlist.map((movie) => (
            <MovieCard
              key={movie.movieId || movie.id}
              movie={movie}
              onRemove={handleRemove}
            />
          ))}
        </div>
      ) : (
        <p className="text-white">No movies in watchlist.</p>
      )}
    </div>
  );
};

export default Watchlist;
