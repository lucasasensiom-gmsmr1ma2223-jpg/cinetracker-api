const express = require("express");
const List = require("../models/List");
const ListItem = require("../models/ListItem");
const { auth } = require("../middleware/auth");

const router = express.Router();

// GET /api/lists  (listas del usuario)
router.get("/", auth, async (req, res) => {
  const lists = await List.find({ userId: req.user.userId }).sort({ createdAt: -1 });
  res.json(lists);
});

// POST /api/lists  (crear lista)
router.post("/", auth, async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Falta name" });

  const list = await List.create({ userId: req.user.userId, name });
  res.status(201).json(list);
});

// GET /api/lists/:id (detalle + items)
router.get("/:id", auth, async (req, res) => {
  const list = await List.findOne({ _id: req.params.id, userId: req.user.userId });
  if (!list) return res.status(404).json({ message: "Lista no encontrada" });

  const items = await ListItem.find({ listId: list._id }).sort({ createdAt: -1 });
  res.json({ list, items });
});

// POST /api/lists/:id/items (añadir item)
router.post("/:id/items", auth, async (req, res) => {
  const { tmdbId, title, posterPath, mediaType } = req.body;

  const list = await List.findOne({ _id: req.params.id, userId: req.user.userId });
  if (!list) return res.status(404).json({ message: "Lista no encontrada" });

  if (!tmdbId || !title || !mediaType) {
    return res.status(400).json({ message: "Faltan tmdbId, title, mediaType" });
  }

  const item = await ListItem.create({
    listId: list._id,
    tmdbId,
    title,
    posterPath: posterPath || "",
    mediaType
  });

  res.status(201).json(item);
});

// DELETE /api/lists/:id/items/:itemId (borrar item)
router.delete("/:id/items/:itemId", auth, async (req, res) => {
  const list = await List.findOne({ _id: req.params.id, userId: req.user.userId });
  if (!list) return res.status(404).json({ message: "Lista no encontrada" });

  const deleted = await ListItem.findOneAndDelete({ _id: req.params.itemId, listId: list._id });
  if (!deleted) return res.status(404).json({ message: "Item no encontrado" });

  res.json({ message: "Item eliminado" });
});

module.exports = router;
