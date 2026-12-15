
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../header-responsive.css";

function Header() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">

        <Link to="/" className="brand" onClick={closeMenu}>
          ✿ Craftique
        </Link>

        <nav className="main-nav">
          <Link className="active" to="/" onClick={closeMenu}>Home</Link>
          <Link to="/shop" onClick={closeMenu}>Shop</Link>
          <a href="/#collections" onClick={closeMenu}>Collections</a>
          <a href="/#artisans" onClick={closeMenu}>Artisans</a>
          <a href="/#about" onClick={closeMenu}>About Us</a>
          <a href="/#journal" onClick={closeMenu}>Journal</a>
        </nav>

        <div className="header-actions">
          <Link to="/shop">⌕</Link>
          <Link to="/shop">♡</Link>
          <Link to="/shop">♧ 0</Link>

          {user ? (
            <>
              <span className="header-user">
                Hello, {user.name}
              </span>

              <button
                type="button"
                className="header-auth-button"
                onClick={logout}
              >
                Log Out
              </button>
            </>
          ) : (
            <Link to="/login" className="header-auth-button">
              Sign In
            </Link>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (
          <nav className="mobile-nav">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/shop" onClick={closeMenu}>Shop</Link>
            <a href="/#collections" onClick={closeMenu}>Collections</a>
            <a href="/#artisans" onClick={closeMenu}>Artisans</a>
            <a href="/#about" onClick={closeMenu}>About Us</a>
            <a href="/#journal" onClick={closeMenu}>Journal</a>

            {user ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  closeMenu();
                }}
              >
                Log Out
              </button>
            ) : (
              <Link to="/login" onClick={closeMenu}>
                Sign In
              </Link>
            )}
          </nav>
        )}

      </div>
    </header>
  );
}

export default Header;