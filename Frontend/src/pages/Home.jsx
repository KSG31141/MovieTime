import React, { useEffect, useState } from "react";
import MovieRow from "../components/MovieRow";

const Home = () => {
  const [sections, setSections] = useState({
    trending: [],
    action: [],
    comedy: [],
    telugu: [],
    hindi: [],
    tamil: [],
    malayalam: [],
    kannada: [],
    teluguWeb: [],
    hindiWeb: [],
    englishWeb: [],
  });

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchCategory = async (url) => {
      const res = await fetch(url);
      const data = await res.json();
      return data.results;
    };

    const fetchAll = async () => {
      const trending = await fetchCategory(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
      );
      const action = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`
      );
      const comedy = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`
      );
      const telugu = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=te`
      );
      const hindi = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi`
      );
      const tamil = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&sort_by=popularity.desc`
      );
      const malayalam = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ml&sort_by=popularity.desc`
      );
      const kannada = await fetchCategory(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=kn&sort_by=popularity.desc`
      );
      const teluguWeb = await fetchCategory(
        `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_original_language=te&sort_by=popularity.desc`
      );
      const hindiWeb = await fetchCategory(
        `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_original_language=hi&sort_by=popularity.desc`
      );
      const englishWeb = await fetchCategory(
        `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_original_language=en&sort_by=popularity.desc`
      );

      setSections({
        trending,
        action,
        comedy,
        telugu,
        hindi,
        tamil,
        malayalam,
        kannada,
        teluguWeb,
        hindiWeb,
        englishWeb,
      });
    };

    fetchAll();
  }, []);

  return (
    <div className="bg-[#0f1115] text-white px-6 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">🎬 StreamHub</h1>

      <MovieRow title="🔥 Trending Now" movies={sections.trending} categoryKey="trending" />
      <MovieRow title="💥 Action Movies" movies={sections.action} categoryKey="action" />
      <MovieRow title="😂 Comedy Picks" movies={sections.comedy} categoryKey="comedy" />
      <MovieRow title="🌐 Telugu Movies" movies={sections.telugu} categoryKey="telugu" />
      <MovieRow title="🌏 Hindi Movies" movies={sections.hindi} categoryKey="hindi" />
      <MovieRow title="🎬 Tamil Movies" movies={sections.tamil} categoryKey="tamil" />
      <MovieRow title="🎬 Malayalam Movies" movies={sections.malayalam} categoryKey="malayalam" />
      <MovieRow title="🎬 Kannada Movies" movies={sections.kannada} categoryKey="kannada" />
      <MovieRow title="📺 Telugu Web Series" movies={sections.teluguWeb} categoryKey="telugu-web" />
      <MovieRow title="📺 Hindi Web Series" movies={sections.hindiWeb} categoryKey="hindi-web" />
      <MovieRow title="📺 English Web Series" movies={sections.englishWeb} categoryKey="english-web" />
    </div>
  );
};

export default Home;
