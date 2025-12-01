// models/user.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// User schema: this defines the structure of user documents in MongoDB
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: true,
  },

  joinedAt: {
    type: Date,
    default: Date.now,
  }
});

// Hash password before saving user
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10); // Generate salt with 10 rounds
    this.password = await bcrypt.hash(this.password, salt); // Hash the password
    next();
  } catch (err) { // Handle errors
    next(err);
  }
});

// Export model
module.exports = mongoose.model("User", UserSchema);
