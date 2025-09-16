// MoviesList.jsx
import React from 'react';
import CategoryRow from './CategoryRow';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const base = `https://api.themoviedb.org/3`;

const MoviesList = () => {
  return (
    <div className="bg-[#0f1115] text-white px-6 py-10 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-center">🔥 StreamHub Categories</h2>

      <CategoryRow
        title="Popular Tamil Movies"
        fetchUrl={`${base}/discover/movie?api_key=${API_KEY}&with_original_language=ta`}
      />
      <CategoryRow
        title="Popular Malayalam Movies"
        fetchUrl={`${base}/discover/movie?api_key=${API_KEY}&with_original_language=ml`}
      />
      <CategoryRow
        title="Popular Kannada Movies"
        fetchUrl={`${base}/discover/movie?api_key=${API_KEY}&with_original_language=kn`}
      />
      <CategoryRow
        title="Popular Telugu Web Series"
        fetchUrl={`${base}/discover/tv?api_key=${API_KEY}&with_original_language=te`}
      />
      <CategoryRow
        title="Popular Hindi Web Series"
        fetchUrl={`${base}/discover/tv?api_key=${API_KEY}&with_original_language=hi`}
      />
      <CategoryRow
        title="Popular English Web Series"
        fetchUrl={`${base}/discover/tv?api_key=${API_KEY}&with_original_language=en`}
      />
    </div>
  );
};

export default MoviesList;
