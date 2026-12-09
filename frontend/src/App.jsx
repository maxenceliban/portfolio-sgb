import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { fetchProfil, fetchProjets, fetchCompetences } from "./api.js";
import Navbar from "./components/Navbar.jsx";
import Accueil from "./pages/Accueil.jsx";
import Projets from "./pages/Projets.jsx";
import ProjetDetail from "./pages/ProjetDetail.jsx";
import APropos from "./pages/APropos.jsx";

export default function App() {
  const [profil, setProfil] = useState(null);
  const [projets, setProjets] = useState([]);
  const [competences, setCompetences] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    async function chargerDonnees() {
      try {
        const [dataProfil, dataProjets, dataCompetences] = await Promise.all([
          fetchProfil(),
          fetchProjets(),
          fetchCompetences(),
        ]);
        setProfil(dataProfil);
        setProjets(dataProjets);
        setCompetences(dataCompetences);
      } catch (err) {
        setErreur(err.message);
      } finally {
        setChargement(false);
      }
    }

    chargerDonnees();
  }, []);

  if (chargement) return <p>Chargement du portfolio...</p>;
  if (erreur) return <p>Erreur : {erreur}</p>;

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Accueil
                profil={profil}
                projets={projets}
                competences={competences}
              />
            }
          />
          <Route path="/projets" element={<Projets projets={projets} />} />
          <Route
            path="/projets/:slug"
            element={<ProjetDetail projets={projets} />}
          />
          <Route path="/a-propos" element={<APropos profil={profil} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}