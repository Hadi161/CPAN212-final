const express = require("express"); // express for routing
const router = express.Router(); // create router instance
const passport = require("passport"); // passport for authentication

const User = require("../models/user"); // user model

// GET: Registration page
router.get("/register", (req, res) => {
  res.render("users/register");
});

// POST: Handle registration
router.post("/register", async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  let errors = [];

  // Basic validation
  if (!username || !email || !password || !confirmPassword) {
    errors.push("All fields are required.");
  }

  if (password !== confirmPassword) {
    errors.push("Passwords do not match, please try agian.");
  }

  if (password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }

  // If there are errors, re-render page
  if (errors.length > 0) {
    return res.render("users/register", {
      errors,
      username,
      email,
    });
  }

  try {
    // Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.render("users/register", {
        errors: ["Email is already registered."],
        username,
        email,
      });
    }

    // Create new user
    const newUser = new User({
      username,
      email,
      password,
    });

    await newUser.save();

    // Redirect to login after success
    res.redirect("/login");

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).send("Server Error");
  }
});

// GET: Login page
router.get("/login", (req, res) => {
  res.render("users/login");
});

// POST: Login handler (Method 1)
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    // If login failed
    if (!user) {
      return res.render("users/login", {
        error: info ? info.message : "Invalid email or password."
      });
    }

    // If login successful
    req.logIn(user, (err) => {
      if (err) return next(err);
      return res.redirect("/movies");
    });
  })(req, res, next);
});

// GET: Logout handler
router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/login");
  });
});

module.exports = router;


