require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { connectDB } = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const listRoutes = require("./routes/list.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "CineTracker API funcionando" });
});

app.use("/api/auth", authRoutes);
app.use("/api/lists", listRoutes);

const PORT = process.env.PORT || 4000;

connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`🚀 API escuchando en http://localhost:${PORT}`));
});
