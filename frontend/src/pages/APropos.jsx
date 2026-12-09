import { useEffect, useState } from "react";
import { fetchParcours } from "../api.js";

export default function APropos({ profil }) {
  const [parcours, setParcours] = useState([]);

  useEffect(() => {
    fetchParcours()
      .then(setParcours)
      .catch(() => setParcours([]));
  }, []);

  return (
    <section id="a-propos">
      <h1>À propos</h1>

      {profil && (
        <>
          <div className="apropos-intro">
            {(profil.apropos ?? []).map((paragraphe) => (
              <p key={paragraphe}>{paragraphe}</p>
            ))}

            {profil.cv && (
              <a href={profil.cv} download className="btn">
                Télécharger mon CV (PDF)
              </a>
            )}
          </div>

          <div className="apropos-meta">
            {profil.langues && profil.langues.length > 0 && (
              <div>
                <h2>Langues</h2>
                <ul>
                  {profil.langues.map((item) => (
                    <li key={item.langue}>
                      {item.langue} — {item.niveau}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {profil.interets && profil.interets.length > 0 && (
              <div>
                <h2>Centres d'intérêt</h2>
                <ul>
                  {profil.interets.map((interet) => (
                    <li key={interet}>{interet}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}

      <section className="parcours-section">
        <h2>Parcours</h2>
        <ol className="parcours-frise">
          {parcours.map((etape) => (
            <li key={`${etape.periode}-${etape.titre}`} className="parcours-etape">
              <span className="parcours-periode">{etape.periode}</span>
              <h3>{etape.titre}</h3>
              {etape.lieu && <p className="parcours-lieu">{etape.lieu}</p>}
              {etape.description && <p>{etape.description}</p>}
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}