
const mongoose = require("mongoose"); // mongoose for MongoDB connection

module.exports = () => {
  const localURI = "mongodb://127.0.0.1:27017/moviesdb";
// Connect to local MongoDB
  mongoose.connect(localURI)
    .then(() => console.log("Local MongoDB connected"))
    .catch((err) => console.log("Local MongoDB error:", err));
};
