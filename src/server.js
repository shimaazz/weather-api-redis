const express = require("express");
require("dotenv").config();
const weatherRoutes = require("./routes/weather.routes.js");
const redisClient = require("./config/redis");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Weather API is running!",
  });
});
app.use("/api/weather", weatherRoutes);
const startServer = async () => {
  try {
    await redisClient.connect();

    console.log("Connected to Redis");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
