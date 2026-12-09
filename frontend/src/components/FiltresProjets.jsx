export default function FiltresProjets({
  tags,
  tagActif,
  onSelectTag,
  recherche,
  onChangeRecherche,
}) {
  return (
    <div className="projets-filtres">
      <div className="filtres-tags" role="group" aria-label="Filtrer par catégorie">
        {tags.map((tag) => {
          const estActif = tagActif === tag;
          return (
            <button
              key={tag}
              type="button"
              className={estActif ? "tag-btn actif" : "tag-btn"}
              aria-pressed={estActif}
              onClick={() => onSelectTag(tag)}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="filtre-recherche">
        <label htmlFor="recherche-projets" className="sr-only">
          Rechercher un projet
        </label>
        <input
          id="recherche-projets"
          type="search"
          value={recherche}
          onChange={(e) => onChangeRecherche(e.target.value)}
          placeholder="Rechercher (titre, techno, tag...)"
        />
        {(tagActif !== "Tous" || recherche.trim() !== "") && (
          <button
            type="button"
            className="reset-btn"
            onClick={() => {
              onSelectTag("Tous");
              onChangeRecherche("");
            }}
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}