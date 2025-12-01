// routes/movies.js
const express = require("express"); // express for routing
const router = express.Router(); // create router instance

const Movie = require("../models/movie"); // movie model
const verifyAuthenticated = require("../middleware/authMiddleware"); // auth middleware
const checkOwner = require("../middleware/ownerMiddleware"); // owner check middleware

// GET: List all movies
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find().populate("createdBy", "username");
    res.render("movies/movieList", { movies });
  } catch (error) {
    console.error("Error fetching movies:", error);
    res.status(500).send("Server Error");
  }
});

// GET: Add movie page
router.get("/add", verifyAuthenticated, (req, res) => {
  res.render("movies/addMovie", {
    errors: [],
    title: "",
    year: "",
    genres: "",
    description: "",
    rating: ""
  });
});

// POST: Add new movie with validation
router.post("/add", verifyAuthenticated, async (req, res) => {
  const { title, year, genres, description, rating } = req.body;

  let errors = [];

  // Basic validation
  if (!title) errors.push("Title is required.");
  if (!year) errors.push("Year is required.");
  if (rating === "" || rating < 0 || rating > 10) {
    errors.push("Rating must be between 0 and 10.");
  }

 // If there are errors, re-render page
  if (errors.length > 0) {
    return res.render("movies/addMovie", {
      errors, 
      title,
      year,
      genres,
      description,
      rating,
    });
  }

  try {
    const newMovie = new Movie({
      title,
      year,
      genres: genres ? genres.split(",").map(g => g.trim()) : [],
      description,
      rating,
      createdBy: req.user._id,
    });

    await newMovie.save();
    res.redirect("/movies");
  } catch (error) {
    console.error("Error adding movie, please try agian:", error);
    res.status(500).send("Server Error");
  }
});

// GET: Movie details page
router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).populate("createdBy", "username");

    if (!movie) {
      return res.status(404).send("Movie not found");
    }

    res.render("movies/movieDetails", { movie });
  } catch (error) {
    console.error("Error fetching movie details:", error);
    res.status(500).send("Server Error");
  }
});

// GET: Edit movie page
router.get("/:id/edit", verifyAuthenticated, checkOwner, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).send("Movie not found");
    }

    res.render("movies/editMovie", { movie });
  } catch (error) {
    console.error("Error loading edit page:", error);
    res.status(500).send("Server Error");
  }
});

// POST: Update movie
router.post("/:id/edit", verifyAuthenticated, checkOwner, async (req, res) => {
  const { title, year, genres, description, rating } = req.body;

  try {
    await Movie.findByIdAndUpdate(req.params.id, {
      title,
      year,
      genres: genres ? genres.split(",").map(g => g.trim()) : [],
      description,
      rating,
    });

    res.redirect(`/movies/${req.params.id}`);
  } catch (error) {
    console.error("Error updating movie:", error);
    res.status(500).send("Server Error");
  }
});

// DELETE: Delete movie
router.delete("/:id/delete", verifyAuthenticated, checkOwner, async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect("/movies");
  } catch (error) {
    console.error("Error deleting movie:", error);
    res.status(500).send("Server Error");
  }
});

// GET: Redirect to external recipe site based on movie title
router.get("/:id/recipe", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).send("Movie not found");

    const query = encodeURIComponent(movie.title);
    res.redirect(`https://www.imdb.com/find?q=${query}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
