const mongoose = require("mongoose");

// this part defines the Movie model schema
const MovieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  year: {
    type: Number,
    required: true,
  },

  genres: {
    type: [String], // allow multiple genres
    default: [],
  },

  description: {
    type: String,
    trim: true,
  },

  rating: {
    type: Number,
    min: 0,
    max: 10,
    required: true,
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("Movie", MovieSchema);

