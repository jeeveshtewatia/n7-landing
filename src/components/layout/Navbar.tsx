import { useState } from "react";
import Button from "../ui/Button";
import "./Navbar.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = () => setMobileOpen((prev) => !prev);
  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <a href="#" className="navbar__logo">
          N7
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar__links">
          <div className="navbar__dropdown">
            <button className="navbar__link">
              SOLUTIONS
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="navbar__dropdown-menu">
              <a href="#solutions" className="navbar__dropdown-item">Core Banking CB7</a>
              <a href="#solutions" className="navbar__dropdown-item">Digital Banking N7</a>
              <a href="#solutions" className="navbar__dropdown-item">Open Banking</a>
              <a href="#solutions" className="navbar__dropdown-item">Loan Origination</a>
              <a href="#solutions" className="navbar__dropdown-item">Loan Management</a>
            </div>
          </div>

          <div className="navbar__dropdown">
            <button className="navbar__link">
              RESOURCES
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="navbar__dropdown-menu">
              <a href="#case-studies" className="navbar__dropdown-item">Case Studies</a>
              <a href="#insights" className="navbar__dropdown-item">Insights</a>
            </div>
          </div>

          <a href="#footer" className="navbar__link">ABOUT US</a>
        </nav>

        {/* CTA */}
        <div className="navbar__cta">
          <Button variant="outline">REQUEST DEMO</Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="navbar__hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e9f4f9" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e9f4f9" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="navbar__mobile">
          <a href="#solutions" className="navbar__mobile-link" onClick={closeMenu}>Solutions</a>
          <a href="#case-studies" className="navbar__mobile-link" onClick={closeMenu}>Resources</a>
          <a href="#footer" className="navbar__mobile-link" onClick={closeMenu}>About Us</a>
          <Button variant="primary" fullWidth onClick={closeMenu}>
            Request Demo
          </Button>
        </div>
      )}
    </header>
  );
}
