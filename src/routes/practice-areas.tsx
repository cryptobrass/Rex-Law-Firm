import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  FileCheck,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Corporate and Commercial Law",
    description:
      "Strategic legal support for business formation, governance, commercial transactions, and day-to-day operational decision-making.",
    details: ["Entity structuring", "Shareholder guidance", "Contract strategy"],
  },
  {
    icon: Building2,
    title: "Business Advisory and Legal Consultancy",
    description:
      "Practical guidance for founders, executives, and investors navigating growth, risk, and complex commercial obligations.",
    details: ["Risk management", "Operational advice", "Commercial planning"],
  },
  {
    icon: FileCheck,
    title: "Contract Drafting and Review",
    description:
      "Careful drafting and review to protect your position, reduce ambiguity, and strengthen legal clarity in every agreement.",
    details: ["Commercial terms", "Vendor contracts", "Negotiation support"],
  },
  {
    icon: Landmark,
    title: "Real Estate and Property Law",
    description:
      "Clear, detail-oriented support across property acquisition, disposals, compliance reviews, and dispute resolution.",
    details: ["Due diligence", "Purchase & sale", "Title concerns"],
  },
  {
    icon: Scale,
    title: "Litigation and Dispute Resolution",
    description:
      "Measured advocacy and strategic planning to protect your position in disputes, negotiation, and formal legal proceedings.",
    details: ["Claim preparation", "Negotiation", "Court representation"],
  },
  {
    icon: ShieldCheck,
    title: "Intellectual Property Law",
    description:
      "Support for protecting brand identity, commercial assets, and proprietary value across development and commercialisation.",
    details: ["IP strategy", "Brand protection", "Ownership review"],
  },
  {
    icon: Users,
    title: "Family Law",
    description:
      "Sensitive, client-focused legal guidance for personal matters that affect your family, future, and peace of mind.",
    details: ["Family matters", "Settlement support", "Document review"],
  },
  {
    icon: Gavel,
    title: "Employment and Labour Law",
    description:
      "Support for employers and employees facing workplace issues, contract disputes, policy reviews, and compliance questions.",
    details: ["Policy review", "Advisory support", "Workplace disputes"],
  },
  {
    icon: Landmark,
    title: "Regulatory Compliance",
    description:
      "Practical compliance advice that helps organisations meet obligations while reducing operational and reputational risk.",
    details: ["Framework review", "Governance support", "Risk advice"],
  },
];

function PracticeAreasPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Practice Areas</span>
          <h1>Reliable legal guidance for every stage of your next move.</h1>
          <p>
            REX LAW FIRM offers practical legal support across business, personal, and regulatory
            matters. The service list below is intended as a draft overview for approval and can be
            refined to match the firm’s final practice profile.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="section-header">
          <div>
            <span className="eyebrow eyebrow-dark">Core capabilities</span>
            <h2>Focused legal expertise for complex decisions.</h2>
          </div>
        </div>

        <div className="service-grid">
          {services.map(({ icon: Icon, title, description, details }) => (
            <article key={title} className="service-card">
              <div className="service-icon">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" style={{ paddingBottom: "110px" }}>
        <div className="cta-panel" style={{ marginTop: 0, marginBottom: 0 }}>
          <div>
            <span className="eyebrow eyebrow-light">Need clarity on your matter?</span>
            <h2>Speak with a legal professional who understands your goals.</h2>
          </div>
          <Link to="/contact" className="btn btn-light">
            Book a Consultation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/practice-areas")({
  component: PracticeAreasPage,
});
