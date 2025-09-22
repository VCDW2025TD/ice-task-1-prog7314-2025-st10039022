const express = require("express");
const router = express.Router();
const Meme = require("../models/Meme");

// POST /memes → Create a new meme
router.post("/", async (req, res) => {
  try {
    const { userId, title, imageUrl, description } = req.body;
    if (!userId || !title || !imageUrl) {
      return res.status(400).json({ error: "userId, title, and imageUrl are required" });
    }

    const meme = new Meme({ userId, title, imageUrl, description });
    await meme.save();
    res.status(201).json(meme);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /memes → Fetch all memes OR filter by ?userId=
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    const query = userId ? { userId } : {};
    const memes = await Meme.find(query).sort({ createdAt: -1 });
    res.json(memes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /memes/:id → Fetch meme by ID
router.get("/:id", async (req, res) => {
  try {
    const meme = await Meme.findById(req.params.id);
    if (!meme) return res.status(404).json({ error: "Meme not found" });
    res.json(meme);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
