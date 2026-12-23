const { getWeather } = require("../services/weather.service");

const getWeatherByCity = async (req, res) => {
  const { city } = req.params;

  try {
    const weather = await getWeather(city);

    res.status(200).json(weather);
  } catch (error) {
    console.error("Weather API Error:", error.message);

    const status = error.response?.status;

    if (status === 400 || status === 404) {
      return res.status(404).json({
        message: "City not found",
      });
    }

    if (status === 429) {
      return res.status(429).json({
        message: "Weather API rate limit exceeded",
      });
    }

    if (status === 401 || status === 403) {
      return res.status(500).json({
        message: "Weather API configuration error",
      });
    }

    return res.status(503).json({
      message: "Weather service is temporarily unavailable",
    });
  }
};

module.exports = { getWeatherByCity };
