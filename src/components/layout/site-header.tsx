import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import rexLogo from "@/assets/Rex Law Firm Gold Emblem Logo.png";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Practice Areas", to: "/practice-areas" },
  { label: "About Us", to: "/about" },
  { label: "Our Team", to: "/team" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="REX Law Firm home">
          <span className="brand-mark">
            <img src={rexLogo} alt="REX Law Firm logo" />
          </span>
        </Link>

        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " main-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>
            Book a Consultation <span aria-hidden="true">↗</span>
          </Link>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
