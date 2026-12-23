const axios = require("axios");
const redisClient = require("../config/redis");

const getWeather = async (city) => {
  const cacheKey = `weather:${city.toLowerCase().trim()}`;

  try {
    if (redisClient.isReady) {
      const cachedWeather = await redisClient.get(cacheKey);

      if (cachedWeather) {
        return JSON.parse(cachedWeather);
      }
    }
  } catch (error) {
    console.error("Redis GET Error:", error.message);
  }

  const response = await axios.get(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}`,
    {
      params: {
        key: process.env.WEATHER_API_KEY,
        unitGroup: "metric",
        include: "current",
      },
      timeout: 10000,
    },
  );

  const weather = response.data;

  try {
    if (redisClient.isReady) {
      await redisClient.set(cacheKey, JSON.stringify(weather), {
        EX: 60 * 60 * 12,
      });
    }
  } catch (error) {
    console.error("Redis SET Error:", error.message);
  }

  return weather;
};

module.exports = { getWeather };
