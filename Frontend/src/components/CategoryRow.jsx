// components/CategoryRow.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CategoryRow = ({ title, fetchUrl }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const res = await fetch(fetchUrl);
      const data = await res.json();
      setMovies(data.results || []);
    };
    getData();
  }, [fetchUrl]);

  return (
    <div className="mb-10">
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id} className="flex-none w-[160px]">
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
              className="rounded-md h-[240px] object-cover"
            />
            <p className="text-sm mt-1 truncate">{movie.title || movie.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryRow;
