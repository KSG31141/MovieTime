import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const UpcomingSlider = () => {
  const [movies, setMovies] = useState([]);
  const [index, setIndex] = useState(0);
  const location = useLocation(); // ✅ You can keep this here

  useEffect(() => {
    const fetchUpcomingIndia = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&region=IN`
        );
        const data = await res.json();

        const filtered = data.results
          .filter((m) => m.backdrop_path)
          .sort((a, b) => b.popularity - a.popularity)
          .slice(0, 10);

        setMovies(filtered);
      } catch (err) {
        console.error("Error fetching Indian upcoming movies:", err);
      }
    };

    fetchUpcomingIndia();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [movies]);

  // ✅ Safe return AFTER all hooks are declared
  if (location.pathname !== "/") return null;

  if (movies.length === 0) return null;

  const movie = movies[index];
  const bg = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % movies.length);
  };

  return (
    <div className="relative w-full h-[75vh] overflow-hidden">
      <div className="absolute top-6 left-6 z-30">
        <h1 className="text-3xl sm:text-4xl font-bold text-white drop-shadow-md">
          Upcoming Movies
        </h1>
      </div>

      <button
        onClick={handleNext}
        className="absolute right-6 bottom-6 z-30 bg-white text-black font-bold px-4 py-2 rounded hover:bg-gray-200 transition"
      >
        Next
      </button>

      <AnimatePresence>
        <motion.div
          key={movie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
          >
            <div className="w-full h-full bg-gradient-to-r from-black/80 via-black/50 to-transparent flex items-end sm:items-center justify-start px-6 sm:px-12 py-10 sm:py-20">
              <div className="max-w-xl">
                <p className="text-sm text-gray-300 mb-2">
                  Language: {movie.original_language?.toUpperCase()}
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
                  {movie.title}
                </h2>
                <p className="text-gray-200 text-sm sm:text-base mb-6 line-clamp-4">
                  {movie.overview || "No description available."}
                </p>
                <Link
                  to={`/movie/${movie.id}`}
                  className="inline-block bg-red-600 hover:bg-red-700 px-6 py-2 rounded text-white font-medium transition duration-300"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default UpcomingSlider;
