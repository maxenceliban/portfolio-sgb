import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import ProjetCard from "../components/ProjetCard.jsx";
import Competences from "../components/Competences.jsx";

export default function Accueil({ profil, projets, competences }) {
  return (
    <>
      <Hero profil={profil} />

      <section id="apercu-projets">
        <div className="section-header">
          <h2>Projets récents</h2>
          <Link to="/projets">Voir tous les projets</Link>
        </div>

        <div className="projets-grille">
          {projets.slice(0, 3).map((projet) => (
            <ProjetCard key={projet.slug} projet={projet} />
          ))}
        </div>
      </section>

      <Competences groupes={competences} />
    </>
  );
}