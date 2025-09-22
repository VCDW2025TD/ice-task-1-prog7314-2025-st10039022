require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON request bodies

// Routes
const memesRouter = require("./routes/memes");
app.use("/memes", memesRouter);

// Default route
app.get("/", (req, res) => {
  res.send(" MemeStream API is running...");
});

// Connect to MongoDB and start server
const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error(" MONGO_URI not set in .env file");
  process.exit(1);
}

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log(" MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error(" Database connection error:", err);
    process.exit(1);
  });
