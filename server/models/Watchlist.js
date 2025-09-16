// models/Watchlist.js
import mongoose from 'mongoose';

const watchlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    movieId: {
      type: String,
      required: true,
    },
    title: String,
    posterPath: String,
    backdropPath: String,
    voteAverage: Number,
    overview: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Watchlist', watchlistSchema);
