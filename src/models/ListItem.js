const mongoose = require("mongoose");

const listItemSchema = new mongoose.Schema(
  {
    listId: { type: mongoose.Schema.Types.ObjectId, ref: "List", required: true },
    tmdbId: { type: Number, required: true },
    title: { type: String, required: true },
    posterPath: { type: String, default: "" },
    mediaType: { type: String, enum: ["movie", "tv"], required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ListItem", listItemSchema);
