import express from "express";
import cors from "cors";
import contenuRouter from "./routes/contenu.js";

const app = express();
const PORT = process.env.PORT || 3000;

const originesAutorisees = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://localhost:3000",
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Autorise les requêtes sans origin (ex: tests directs) ou depuis les origines autorisées
      if (!origin || originesAutorisees.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origine non autorisée par CORS"));
    },
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API Portfolio SGB opérationnelle" });
});

app.use("/api", contenuRouter);

app.listen(PORT, () => {
  console.log(`Serveur API démarré sur http://localhost:${PORT}`);
});