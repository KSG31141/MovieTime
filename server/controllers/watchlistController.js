// controllers/watchlistController.js
import Watchlist from '../models/Watchlist.js';

export const addToWatchlist = async (req, res) => {
  const {
    movieId,
    title,
    posterPath,
    backdropPath,
    voteAverage,
    overview,
  } = req.body;

  try {
    const alreadyExists = await Watchlist.findOne({
      user: req.user._id,
      movieId,
    });

    if (alreadyExists) {
      return res.status(400).json({ message: "Movie already in watchlist" });
    }

    const movie = await Watchlist.create({
      user: req.user._id,
      movieId,
      title,
      posterPath,
      backdropPath,
      voteAverage,
      overview,
    });

    res.status(201).json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.user._id });
    res.json(watchlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const removeFromWatchlist = async (req, res) => {
  try {
    const deleted = await Watchlist.findOneAndDelete({
      user: req.user._id,
      movieId: req.params.movieId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Movie not found in watchlist" });
    }

    res.json({ message: "Movie removed from watchlist" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
