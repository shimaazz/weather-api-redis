const express = require("express");
const { getWeatherByCity } = require("../controllers/weather.controller.js");

const router = express.Router();

router.get("/:city", getWeatherByCity);

module.exports = router;
