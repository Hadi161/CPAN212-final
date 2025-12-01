// Load environment variables
require("dotenv").config();
const express = require("express"); // Express framework
const mongoose = require("mongoose"); // Mongoose for MongoDB
const session = require("express-session"); // Session management
const passport = require("passport");// Authentication
const methodOverride = require("method-override");// HTTP method override
const path = require("path"); // Path module

// Initialize Express app
const app = express();


// passport configuration
require("./config/passport")(passport);

// Database connection
require("./config/database")();

// Body parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Method override for PUT and DELETE
app.use(methodOverride("_method"));

// Public folder
app.use(express.static(path.join(__dirname, "public")));

// session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
  })
);

// Initialize passport middleware
app.use(passport.initialize());
app.use(passport.session());

// make user available in templates
app.use(function (req, res, next) {
  res.locals.user = req.user || null;
  next();
});

// Set view engine
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/", require("./routes/users"));
app.use("/movies", require("./routes/movies"));

// home route
app.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


















