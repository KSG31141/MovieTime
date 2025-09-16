import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&query=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    }
  }, [query]);

  return (
    <div className="p-6 min-h-screen bg-black text-white">
      <h2 className="text-3xl font-bold mb-6">
        🔍 Search Results for: <span className="text-red-500">{query}</span>
      </h2>

      {loading ? (
        <p className="text-lg text-gray-300">Loading...</p>
      ) : results.length === 0 ? (
        <p className="text-lg text-gray-400">No results found.</p>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center">
          {results.map((movie) => (
            <Link to={`/movie/${movie.id}`} key={movie.id} className="text-inherit no-underline">
              <div className="w-[160px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md hover:scale-105 transition-all duration-300">
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-[240px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[240px] flex items-center justify-center bg-gray-700 text-sm text-gray-400">
                    No Image
                  </div>
                )}
                <div className="p-2 text-center">
                  <p className="font-bold text-white text-sm truncate">{movie.title}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {movie.release_date?.slice(0, 4) || "N/A"}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
