const express = require("express");
const router = express.Router();
const Faculty = require("../models/faculty");

// GET all faculty
router.get("/", async (req, res) => {
  try {
    const faculty = await Faculty.find();
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
