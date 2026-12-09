import { useMemo, useState } from "react";
import FiltresProjets from "../components/FiltresProjets.jsx";
import ProjetCard from "../components/ProjetCard.jsx";

export default function Projets({ projets }) {
  const [tagActif, setTagActif] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  const tagsDisponibles = useMemo(() => {
    const ensemble = new Set();
    projets.forEach((projet) => {
      (projet.tags ?? []).forEach((tag) => ensemble.add(tag));
    });
    return ["Tous", ...Array.from(ensemble)];
  }, [projets]);

  const projetsFiltres = useMemo(() => {
    const terme = recherche.trim().toLowerCase();

    return projets.filter((projet) => {
      const correspondTag =
        tagActif === "Tous" || (projet.tags ?? []).includes(tagActif);

      if (!correspondTag) return false;
      if (!terme) return true;

      const champsTexte = [
        projet.titre,
        projet.resume,
        projet.contexte,
        projet.resultat,
        ...(projet.tags ?? []),
        ...(projet.technos ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return champsTexte.includes(terme);
    });
  }, [projets, tagActif, recherche]);

  return (
    <section id="projets-page">
      <h1>Projets</h1>

      <FiltresProjets
        tags={tagsDisponibles}
        tagActif={tagActif}
        onSelectTag={setTagActif}
        recherche={recherche}
        onChangeRecherche={setRecherche}
      />

      {projetsFiltres.length === 0 ? (
        <p className="aucun-resultat">
          Aucun projet ne correspond à votre sélection.
        </p>
      ) : (
        <div className="projets-grille">
          {projetsFiltres.map((projet) => (
            <ProjetCard key={projet.slug} projet={projet} />
          ))}
        </div>
      )}
    </section>
  );
}