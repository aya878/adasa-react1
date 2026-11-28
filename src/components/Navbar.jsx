
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img
            src="https://adasa-psi.vercel.app/assets/logo-GdqARQRt.png"
            alt="Photography Logo"
          />

          <div className="logo-text">
            <span>عدسة</span>
            <small>عالم التصوير الفوتوغرافي</small>
          </div>
        </Link>

        <div className="navbar-links">
          <NavLink to="/" end>الرئيسية</NavLink>
          <NavLink to="/blog">المدونة</NavLink>
        </div>

        <div className="navbar-actions">
          <Link to="/blog" className="btn-primary">
            ابدأ القراءة
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            <NavLink to="/" end onClick={closeMenu}>
              الرئيسية
            </NavLink>

            <NavLink to="/blog" onClick={closeMenu}>
              المدونة
            </NavLink>
         

            <Link to="/blog" className="btn-primary" onClick={closeMenu}>
              ابدأ القراءة
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
