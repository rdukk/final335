const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: String,
  poster: String,
  rating: String,
  note: String
});

module.exports = mongoose.model("Movie", movieSchema);