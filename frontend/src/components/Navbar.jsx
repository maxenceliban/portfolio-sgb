import { NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.js";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "sombre";

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand" end>
        Portfolio SGB
      </NavLink>

      <div className="nav-liens">
        <NavLink to="/" end>
          Accueil
        </NavLink>
        <NavLink to="/projets">Projets</NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </div>

      <button
        type="button"
        className="theme-toggle"
        aria-pressed={isDark}
        onClick={toggleTheme}
      >
        {isDark ? "Mode clair" : "Mode sombre"}
      </button>
    </nav>
  );
}