import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    name: "Olivia Hart",
    title: "Managing Partner",
    specialty: "Corporate & Commercial Law",
    bio: "Olivia advises founders, executives, and growing businesses on strategic legal decisions and commercial risk.",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Daniel Brooks",
    title: "Senior Counsel",
    specialty: "Litigation & Dispute Resolution",
    bio: "Daniel focuses on dispute resolution, negotiation strategy, and protecting clients in high-stakes legal disputes.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Mila Chen",
    title: "Family Law Advisor",
    specialty: "Family & Personal Matters",
    bio: "Mila supports clients through sensitive, personal matters with clarity, empathy, and thoughtful legal guidance.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Samuel Reid",
    title: "Property Counsel",
    specialty: "Real Estate & Property Law",
    bio: "Samuel advises on acquisition, leasing, and property-related disputes with an emphasis on commercial precision.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Priya Shah",
    title: "Regulatory Advisor",
    specialty: "Compliance & Governance",
    bio: "Priya helps organisations design legal frameworks and operational processes that reduce risk and support compliance.",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Victor Moss",
    title: "Employment Counsel",
    specialty: "Employment & Labour Law",
    bio: "Victor advises clients on workplace matters, contracts, policy review, and dispute prevention.",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
  },
];

function TeamPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Our team</span>
          <h1>Experienced counsel with a disciplined, client-first perspective.</h1>
          <p>
            Our professionals bring legal knowledge, strategic judgment, and responsive guidance to
            every matter, helping clients move forward with clarity and confidence.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article key={member.name} className="team-card">
              <img src={member.image} alt={member.name} />
              <div className="team-copy">
                <h3>{member.name}</h3>
                <span>{member.title}</span>
                <p style={{ marginTop: "12px", marginBottom: "14px" }}>{member.specialty}</p>
                <p>{member.bio}</p>
                <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
                  <a href="/contact" className="icon-button" aria-label={`Contact ${member.name}`}>
                    <Mail size={16} aria-hidden="true" />
                  </a>
                  <a
                    href="/contact"
                    className="icon-button"
                    aria-label={`View LinkedIn for ${member.name}`}
                  >
                    <Linkedin size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" style={{ paddingBottom: "110px" }}>
        <div className="cta-panel" style={{ marginTop: 0, marginBottom: 0 }}>
          <div>
            <span className="eyebrow eyebrow-light">Need support?</span>
            <h2>Book a consultation to discuss your legal matter.</h2>
          </div>
          <Link to="/contact" className="btn btn-light">
            Book a Consultation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/team")({
  component: TeamPage,
});
