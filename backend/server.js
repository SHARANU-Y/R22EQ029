const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory storage (temporary)
const urls = {};

// API to shorten URL
app.post("/api/shorten", (req, res) => {
  const { originalUrl } = req.body;
  if (!originalUrl) {
    return res.status(400).json({ error: "URL is required" });
  }

  // generate shortId
  const shortId = Math.random().toString(36).substring(2, 8);
  urls[shortId] = originalUrl;

  res.json({ shortUrl: `http://localhost:5000/${shortId}` });
});

// Redirect route
app.get("/:shortId", (req, res) => {
  const shortId = req.params.shortId;
  const originalUrl = urls[shortId];

  if (originalUrl) {
    return res.redirect(originalUrl);
  } else {
    return res.status(404).json({ error: "Short URL not found" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
