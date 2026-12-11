const API_URL = (
  import.meta.env.VITE_API_URL || "https://portfolio-sgb-sooty.vercel.app"
).replace(/\/$/, "");

async function getJson(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Erreur API (${response.status}) sur ${endpoint}`);
  }
  return response.json();
}

export const fetchProfil = () => getJson("/api/profil");
export const fetchProjets = () => getJson("/api/projets");
export const fetchCompetences = () => getJson("/api/competences");
export const fetchParcours = () => getJson("/api/parcours");