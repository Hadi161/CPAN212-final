const Movie = require("../models/movie");

// Middleware to check if the logged-in user is the owner of the movie
async function checkOwner(req, res, next) {
  try {
    const movieId = req.params.id;
    const movie = await Movie.findById(movieId);

    if (!movie) {
      return res.status(404).send("Sorry, movie not found");
    }

    // Check if the logged-in user is the creator of the movie
    if (movie.createdBy.toString() !== req.user.id) {
      return res.status(403).send("You do not have permission to perform this action");
    }

    next();
  } catch (error) {
    console.error("Owner check error:", error);
    res.status(500).send("Server Error");
  }
}

module.exports = checkOwner;

