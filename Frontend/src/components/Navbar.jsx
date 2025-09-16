import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { FiSearch } from "react-icons/fi";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
    setShowMenu(false); // Close menu on route change
  }, [pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (query.trim()) {
      navigate(`/search?q=${query}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/auth");
  };

  if (pathname === "/auth") {
    return (
      <nav className="bg-gray-900 text-white px-4 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-red-500">MovieTime</Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-gray-900 text-white px-4 py-3 shadow-md relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-red-500">MovieTime</Link>

        {/* Search bar (always visible) */}
        <form
          onSubmit={handleSearch}
          className="flex items-center flex-1 max-w-md bg-white rounded-md px-2"
        >
          <input
            type="text"
            name="search"
            placeholder="Search"
            className="flex-1 py-1 px-2 rounded-md outline-none text-black bg-transparent"
          />
          <button
            type="submit"
            className="text-black text-xl px-1"
          >
            <FiSearch />
          </button>
        </form>

        {/* Hamburger Menu Icon */}
        <button
          className="text-2xl"
          onClick={() => setShowMenu((prev) => !prev)}
        >
          {showMenu ? <IoMdClose /> : <FaBars />}
        </button>
      </div>

      {/* Dropdown Menu */}
      {showMenu && (
        <div className="absolute right-4 top-16 w-48 bg-white text-black rounded-md shadow-lg z-50 py-2 space-y-1">
          {!isLoggedIn ? (
            <Link
              to="/auth"
              className="block px-4 py-2 hover:bg-gray-100"
              onClick={() => setShowMenu(false)}
            >
              Login / Signup
            </Link>
          ) : (
            <>
              <Link
                to="/watchlist"
                className="block px-4 py-2 hover:bg-gray-100"
                onClick={() => setShowMenu(false)}
              >
                Watchlist
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
