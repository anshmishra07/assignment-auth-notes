const express = require("express");
const { Note } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const notes = await Note.findAll({
    where: { userId: req.user.id },
    order: [["createdAt", "DESC"]],
  });

  return res.json({ notes });
});

router.post("/", async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ message: "Title and body are required." });
  }

  const note = await Note.create({
    title: String(title).trim(),
    body: String(body).trim(),
    userId: req.user.id,
  });

  return res.status(201).json({ note });
});

module.exports = router;
