import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import MoviesList from "./components/MoviesList";
import GenreMovies from "./pages/GenerMovies";
import SearchResults from "./pages/SearchResultsPage";
import CategoryPage from "./pages/CategoryPage";
import AuthPage from "./pages/AuthPage";
import UpcomingSlider from "./components/UpcomingSlider";
import WatchlistPage from "./pages/WatchlistPage";


function App() {
  const location = useLocation(); // ✅ move useLocation at the top!

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      {location.pathname === "/" && <UpcomingSlider />} {/* ✅ now works safely */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/genre/:genreId" element={<GenreMovies />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/categories" element={<MoviesList />} />
        <Route path="/category/:categoryKey" element={<CategoryPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />

      </Routes>
    </div>
  );
}

export default App;
