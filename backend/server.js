import cors from "cors";
import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origine non autorisée par CORS"));
    },
  })
);

app.use(express.json());

async function lireJson(nomFichier) {
  const chemin = path.join(__dirname, "data", nomFichier);
  const contenu = await fs.readFile(chemin, "utf-8");
  return JSON.parse(contenu);
}

app.get("/", (_req, res) => {
  res.json({ message: "API Portfolio SGB opérationnelle" });
});

app.get("/api/profil", async (_req, res, next) => {
  try {
    const data = await lireJson("profil.json");
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.get("/api/projets", async (_req, res, next) => {
  try {
    const data = await lireJson("projets.json");
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.get("/api/competences", async (_req, res, next) => {
  try {
    const data = await lireJson("competences.json");
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.get("/api/parcours", async (_req, res, next) => {
  try {
    const data = await lireJson("parcours.json");
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ erreur: "Erreur interne du serveur" });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Serveur API démarré sur http://localhost:${PORT}`);
  });
}

export default app;