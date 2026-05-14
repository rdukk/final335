const express = require("express");
const axios = require("axios");
const router = express.Router();

const Movie = require("../models/Movie");

router.get("/", async (req, res) => {
  const movies = await Movie.find();
  res.render("index", { movies });
});

router.post("/add", async (req, res) => {
  const { title, note } = req.body;

  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${process.env.OMDB_KEY}&t=${title}`
  );

  const data = response.data;

  const newMovie = new Movie({
    title: data.Title,
    poster: data.Poster,
    rating: data.imdbRating,
    note
  });

  await newMovie.save();

  res.redirect("/");
});

module.exports = router;