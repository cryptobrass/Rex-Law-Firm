import type { ReactNode } from "react";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/site-header";
import rexLogo from "@/assets/Rex Law Firm Gold Emblem Logo.png";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <div id="main-content">{children}</div>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-branding">
            <Link to="/" className="brand footer-brand" aria-label="REX Law Firm home">
              <span className="brand-mark footer-mark">
                <img src={rexLogo} alt="REX Law Firm logo" />
              </span>
            </Link>
            <p>
              Strategic legal counsel for businesses, families, and individuals who value clarity,
              discretion, and confidence.
            </p>
          </div>

          <div className="footer-links-group">
            <h3>Navigate</h3>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/practice-areas">Practice Areas</Link>
              <Link to="/about">About Us</Link>
              <Link to="/team">Our Team</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="footer-links-group">
            <h3>Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={14} aria-hidden="true" />
                <span>10 King Street, Suite 310, New York, NY 10012</span>
              </li>
              <li>
                <Phone size={14} aria-hidden="true" />
                <span>+1 (212) 555-0198</span>
              </li>
              <li>
                <Mail size={14} aria-hidden="true" />
                <span>hello@rexlawfirm.com</span>
              </li>
            </ul>
          </div>

          <div className="footer-cta">
            <p>Client-first legal advice tailored to your next move.</p>
            <Link to="/contact" className="btn btn-primary btn-small">
              Book a Consultation <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bar">
          <span>© {new Date().getFullYear()} REX Law Firm</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
