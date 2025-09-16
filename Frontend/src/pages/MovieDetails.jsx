import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { addToWatchlist } from "../api/watchlistApi";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [videoKey, setVideoKey] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [genreLangMovies, setGenreLangMovies] = useState([]);
  const [notFound, setNotFound] = useState(false);

  const fetchByGenreAndLanguage = async (genreId, lang) => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&with_genres=${genreId}&with_original_language=${lang}&sort_by=popularity.desc`
      );
      const data = await res.json();
      setGenreLangMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching genre-lang movies", error);
    }
  };

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}&append_to_response=videos`
        );

        if (!res.ok) {
          setNotFound(true);
          return;
        }

        const data = await res.json();
        setMovie(data);

        const trailer = data.videos?.results?.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
        setVideoKey(trailer?.key);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setNotFound(true);
      }
    };

    const fetchRelated = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
        );

        if (!res.ok) return;

        const data = await res.json();
        setRelatedMovies(data.results || []);
      } catch (error) {
        console.error("Error fetching related movies:", error);
      }
    };

    const init = async () => {
      await fetchMovie();
      await fetchRelated();
    };

    init();
  }, [id]);

  useEffect(() => {
    if (movie?.genres?.length > 0 && movie.original_language) {
      fetchByGenreAndLanguage(movie.genres[0].id, movie.original_language);
    }
  }, [movie]);

  const handleAddToWatchlist = async () => {
    try {
      await addToWatchlist({
  movieId: movie.id,
  title: movie.title,
  posterPath: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
  backdropPath: `https://image.tmdb.org/t/p/original${movie.backdrop_path}`,
  voteAverage: movie.vote_average,
  overview: movie.overview,
});
      alert("✅ Added to Watchlist");
    } catch (error) {
      console.error("Add to watchlist failed:", error);
      alert("❌ Failed to add to watchlist");
    }
  };

  if (notFound)
    return (
      <div className="text-center text-white mt-10 text-xl">
        ❌ Movie not found. Please try another one.
      </div>
    );

  if (!movie) return <p className="text-center mt-10 text-white">Loading...</p>;

  return (
    <div className="p-4 max-w-5xl mx-auto text-white">
      <h1 className="text-4xl font-extrabold mb-2">{movie.title}</h1>
      <p className="text-sm text-gray-400 mb-4">
        {movie.release_date} | ⭐ {movie.vote_average}
      </p>

      {/* Add to Watchlist Button */}
      <button
        onClick={handleAddToWatchlist}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg mb-6"
      >
        + Add to Watchlist
      </button>

      <p className="mb-6 leading-relaxed">{movie.overview}</p>

      {videoKey && (
        <div className="relative pb-[56.25%] mb-8 h-0 overflow-hidden rounded-lg">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoKey}`}
            title="Trailer"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* Genre Pills */}
      {movie.genres && (
        <div className="flex flex-wrap gap-2 mb-10">
          {movie.genres.map((genre) => (
            <Link
              key={genre.id}
              to={`/genre/${genre.id}-${genre.name.toLowerCase()}`}
              className="bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-full text-sm transition"
            >
              {genre.name}
            </Link>
          ))}
        </div>
      )}

      {/* Related Movies */}
      {relatedMovies.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mb-4">Similar Movies</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
            {relatedMovies.map((related) => (
              <Link
                key={related.id}
                to={`/movie/${related.id}`}
                className="bg-[#1c1c1c] p-2 rounded-lg hover:scale-105 transition-transform block"
              >
                {related.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w300${related.poster_path}`}
                    alt={related.title}
                    className="rounded w-full h-[250px] object-cover"
                  />
                ) : (
                  <div className="bg-gray-600 h-[250px] flex items-center justify-center text-sm">
                    No Image
                  </div>
                )}
                <p className="mt-2 text-center font-semibold">{related.title}</p>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Genre + Language Based Suggestions */}
      {genreLangMovies.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mb-4">
            More {movie.genres?.[0]?.name} Movies in{" "}
            {movie.original_language?.toUpperCase()}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {genreLangMovies.map((item) => (
              <Link
                key={item.id}
                to={`/movie/${item.id}`}
                className="bg-[#1c1c1c] p-2 rounded-lg hover:scale-105 transition-transform block"
              >
                {item.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w300${item.poster_path}`}
                    alt={item.title}
                    className="rounded w-full h-[250px] object-cover"
                  />
                ) : (
                  <div className="bg-gray-600 h-[250px] flex items-center justify-center text-sm">
                    No Image
                  </div>
                )}
                <p className="mt-2 text-center font-semibold">{item.title}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MovieDetails;
