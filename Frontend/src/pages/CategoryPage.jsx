import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MovieCard from "../components/MovieCard"; // reuse same style as MovieRow

const categoryMap = {
  trending: { title: "🔥 Trending Now", url: (key, page, api) => `https://api.themoviedb.org/3/trending/movie/week?api_key=${api}&page=${page}` },
  action: { title: "💥 Action Movies", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_genres=28&page=${page}` },
  comedy: { title: "😂 Comedy Picks", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_genres=35&page=${page}` },
  telugu: { title: "🌐 Telugu Movies", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_original_language=te&page=${page}` },
  hindi: { title: "🌏 Hindi Movies", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_original_language=hi&page=${page}` },
  tamil: { title: "🎬 Tamil Movies", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_original_language=ta&page=${page}` },
  malayalam: { title: "🎬 Malayalam Movies", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_original_language=ml&page=${page}` },
  kannada: { title: "🎬 Kannada Movies", url: (key, page, api) => `https://api.themoviedb.org/3/discover/movie?api_key=${api}&with_original_language=kn&page=${page}` },
  "telugu-web": { title: "📺 Telugu Web Series", url: (key, page, api) => `https://api.themoviedb.org/3/discover/tv?api_key=${api}&with_original_language=te&page=${page}` },
  "hindi-web": { title: "📺 Hindi Web Series", url: (key, page, api) => `https://api.themoviedb.org/3/discover/tv?api_key=${api}&with_original_language=hi&page=${page}` },
  "english-web": { title: "📺 English Web Series", url: (key, page, api) => `https://api.themoviedb.org/3/discover/tv?api_key=${api}&with_original_language=en&page=${page}` },
};

const CategoryPage = () => {
  const { categoryKey } = useParams();
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const config = categoryMap[categoryKey];

  useEffect(() => {
    setMovies([]);  // clear when category changes
    setPage(1);
    setHasMore(true);
  }, [categoryKey]);

  useEffect(() => {
    const fetchData = async () => {
      if (!config) return;
      const url = config.url(categoryKey, page, API_KEY);
      const res = await fetch(url);
      const data = await res.json();

      if (page === 1) {
        setMovies(data.results);
      } else {
        setMovies((prev) => [...prev, ...data.results]);
      }

      if (data.page >= data.total_pages) {
        setHasMore(false);
      }
    };

    fetchData();
  }, [categoryKey, page]);

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  if (!config) {
    return <div className="text-white p-4">Invalid Category</div>;
  }

  return (
    <div className="bg-[#0f1115] min-h-screen text-white px-6 py-8">
      <h2 className="text-3xl font-bold mb-6">{config.title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMore}
            className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
