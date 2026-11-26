import express from "express";
import cors from "cors";
import contenu from "./routes/contenu.js";
const app = express();
const PORT = process.env.PORT ?? 3000;
app.use(cors({ origin: process.env.FRONTEND_URL?.split(",") ?? "*" }));
app.get("/", (req, res) => {
res.json({ message: "API Portfolio SGB opérationnelle" });
});
app.use("/api", contenu);
// Route inconnue -> 404 en JSON
app.use((req, res) => res.status(404).json({ erreur: "Route inconnue" }));
// En local : on démarre le serveur.
// Sur Vercel : Vercel utilise directement l'app exportée.
if (!process.env.VERCEL) {
app.listen(PORT, () => console.log(`API sur http://localhost:${PORT}`));
}
export default app;