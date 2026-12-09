export default function Hero({ profil }) {
  if (!profil) return null;

  return (
    <header className="hero">
      <p className="badge">{profil.disponibilite}</p>
      <h1>{profil.nom}</h1>
      <h2>{profil.titre}</h2>
      <p>{profil.accroche}</p>

      <div className="hero-actions">
        {profil.cv && (
          <a href={profil.cv} download className="btn">
            Télécharger mon CV (PDF)
          </a>
        )}
        {profil.github && (
          <a href={profil.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        {profil.linkedin && (
          <a href={profil.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
      </div>
    </header>
  );
}