import { useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";
import { useAuth } from "../../hooks/useAuth";

export default function SiteHeader() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <NavLink to="/" onClick={closeMenu}>
          <img src="/images/logo-white.png" alt="City Walk" className="logo" />
        </NavLink>

        <div className="who">
          <ThemeToggle />
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <Button variant="ghost" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-gold" onClick={closeMenu}>
              Sign in
            </NavLink>
          )}

          <button
            type="button"
            className="hamburger"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        id="primary-nav"
        className={`wrap nav ${menuOpen ? "open" : ""}`}
        aria-label="Primary"
      >
        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/explore" onClick={closeMenu}>
          Explore
        </NavLink>
        <NavLink to="/shuttle" onClick={closeMenu}>
          Shuttle
        </NavLink>
        <NavLink to="/weather" onClick={closeMenu}>
          Weather
        </NavLink>
      </nav>
    </header>
  );
}