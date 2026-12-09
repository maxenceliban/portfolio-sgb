import { Link, useParams } from "react-router-dom";

export default function ProjetDetail({ projets }) {
  const { slug } = useParams();
  const projet = projets.find((item) => item.slug === slug);

  if (!projet) {
    return (
      <section className="projet-detail">
        <h1>Projet introuvable</h1>
        <p>Ce projet n'existe pas ou a été déplacé.</p>
        <Link to="/projets">Retour à la liste des projets</Link>
      </section>
    );
  }

  return (
    <article className="projet-detail">
      <Link to="/projets" className="retour-lien">
        ← Retour aux projets
      </Link>

      <p className="projet-annee">{projet.annee}</p>
      <h1>{projet.titre}</h1>
      <p className="projet-resume">{projet.resume}</p>

      {projet.image && (
        <img
          src={projet.image}
          alt={projet.imageAlt ?? projet.titre}
          width="800"
          height="420"
        />
      )}

      {projet.contexte && (
        <section>
          <h2>Contexte</h2>
          <p>{projet.contexte}</p>
        </section>
      )}

      {projet.realisations && projet.realisations.length > 0 && (
        <section>
          <h2>Réalisations clés</h2>
          <ul>
            {projet.realisations.map((realisation) => (
              <li key={realisation}>{realisation}</li>
            ))}
          </ul>
        </section>
      )}

      {projet.resultat && (
        <section>
          <h2>Résultat</h2>
          <p>{projet.resultat}</p>
        </section>
      )}

      {projet.technos && projet.technos.length > 0 && (
        <section>
          <h2>Technologies</h2>
          <p>{projet.technos.join(", ")}</p>
        </section>
      )}
    </article>
  );
}