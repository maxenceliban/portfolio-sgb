import { Link } from "react-router-dom";

export default function ProjetCard({ projet }) {
  return (
    <article className="projet-card">
      {projet.image && (
        <img
          src={projet.image}
          alt={projet.imageAlt ?? projet.titre}
          width="400"
          height="220"
          loading="lazy"
        />
      )}

      <div className="projet-contenu">
        <span className="projet-annee">{projet.annee}</span>
        <h3>
          <Link to={`/projets/${projet.slug}`}>{projet.titre}</Link>
        </h3>
        <p>{projet.resume}</p>

        {projet.tags && projet.tags.length > 0 && (
          <div className="projet-tags">
            {projet.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {projet.technos && projet.technos.length > 0 && (
          <p className="projet-technos">
            <strong>Technologies :</strong> {projet.technos.join(", ")}
          </p>
        )}

        <Link to={`/projets/${projet.slug}`} className="projet-lien">
          Voir le détail →
        </Link>
      </div>
    </article>
  );
}