// Middleware to verify if the user is authenticated
function verifyAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/login"); // redirect to correct login page
}

module.exports = verifyAuthenticated;
