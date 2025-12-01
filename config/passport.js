// this file sets up passport.js for user authentication
const LocalStrategy = require("passport-local").Strategy; // using local strategy
const bcrypt = require("bcryptjs"); // for password hashing
const UserModel = require("../models/user"); // user model

module.exports = function (passport) {

  // Local strategy using email + password
  passport.use(
    new LocalStrategy({ usernameField: "email" }, async (emailInput, passwordInput, done) => {
      try {
        // Look for a matching user
        const foundUser = await UserModel.findOne({ email: emailInput });

        if (!foundUser) {
          return done(null, false, { message: "Email not registered." });
        }

        // Check password match
        const passwordMatches = await bcrypt.compare(passwordInput, foundUser.password);

        if (!passwordMatches) {
          return done(null, false, { message: "Incorrect password." });
        }

        // Login successful
        return done(null, foundUser);

      } catch (error) {
        return done(error);
      }
    })
  );

  // Save the user's ID in the session
  passport.serializeUser((userObj, done) => {
    done(null, userObj.id);
  });

  // Retrieve full user using the stored session ID
  passport.deserializeUser(async (id, done) => {
    try {
      const userDetails = await UserModel.findById(id);
      done(null, userDetails);
    } catch (error) {
      done(error, null);
    }
  });

};


