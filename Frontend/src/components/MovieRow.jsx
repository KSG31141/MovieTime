import { Link } from "react-router-dom";

const MovieRow = ({ title, movies, categoryKey }) => {
  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">{title}</h3>

        {/* 👇 View More Link */}
        {categoryKey && (
          <Link
            to={`/category/${categoryKey}`}
            className="text-blue-400 text-sm hover:underline"
          >
            View More
          </Link>
        )}
      </div>

      <div className="flex overflow-x-auto gap-4 scrollbar-hide">
        {movies.map((movie) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className="flex-none w-[160px] hover:scale-105 transition duration-300"
          >
            <div className="bg-[#1c1c1e] rounded-lg shadow">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  className="w-full h-[240px] object-cover rounded-t-lg"
                  alt={movie.title}
                />
              ) : (
                <div className="h-[240px] bg-gray-600 flex items-center justify-center text-sm">
                  No Image
                </div>
              )}
              <div className="p-2">
                <p className="text-sm font-medium truncate">{movie.title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
