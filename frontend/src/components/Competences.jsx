const NIVEAUX = {
  1: "Notions",
  2: "Autonome",
  3: "Avancé",
};

export default function Competences({ groupes }) {
  if (!groupes || groupes.length === 0) return null;

  return (
    <section id="competences">
      <h2>Compétences</h2>

      <div className="competences-groupes">
        {groupes.map((groupe) => (
          <div key={groupe.groupe} className="competence-groupe">
            <h3>{groupe.groupe}</h3>
            <ul>
              {groupe.items.map((item) => (
                <li key={item.nom} className="competence-item">
                  <span>{item.nom}</span>
                  <span className="competence-niveau">
                    {NIVEAUX[item.niveau] ?? "Notions"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}