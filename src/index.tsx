import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, Landmark, Quote, Scale, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

const practiceAreas = [
  {
    icon: Building2,
    title: "Corporate & Commercial Law",
    text: "Strategic support for business formation, governance, contracts, and growth-focused decision-making.",
  },
  {
    icon: Landmark,
    title: "Real Estate & Property",
    text: "Practical guidance across transactions, due diligence, title review, and dispute management.",
  },
  {
    icon: Scale,
    title: "Litigation & Dispute Resolution",
    text: "Measured representation designed to protect your interests in and out of the courtroom.",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance",
    text: "Structured legal advice to help organisations navigate changing obligations with confidence.",
  },
];

const reasons = [
  "Clear, commercially aware legal strategy",
  "Discreet, responsive client service",
  "Practical advice tailored to your real goals",
  "Consistent communication and reliable execution",
];

const teamPreview = [
  {
    name: "Olivia Hart",
    title: "Managing Partner",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Daniel Brooks",
    title: "Commercial Counsel",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Mila Chen",
    title: "Family Law Advisor",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const introAnimation = prefersReducedMotion
    ? { initial: false as const, animate: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  return (
    <main id="top" className="page-shell home-page">
      <section className="hero-law hero-intro">
        <div className="hero-law-overlay" />
        <div className="hero-law-content page-shell">
          <motion.div
            className="hero-copy"
            {...introAnimation}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="eyebrow">STRATEGIC LEGAL COUNSEL</span>
            <h1>Legal Excellence. Strategic Protection. Lasting Confidence.</h1>
            <p>
              REX LAW FIRM provides trusted legal guidance, strategic representation, and practical
              solutions to protect your interests and move you forward.
            </p>
            <div className="cta-row">
              <Link to="/contact" className="btn btn-primary">
                Book a Consultation <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/practice-areas" className="btn btn-secondary">
                Explore Our Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="hero-panel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          >
            <div className="hero-panel-card">
              <div className="panel-badge">
                <Sparkles size={14} aria-hidden="true" /> Trusted counsel
              </div>
              <strong>Decision-ready legal guidance</strong>
              <p>For businesses, families, and individuals navigating complex legal decisions.</p>
              <div className="mini-stats">
                <div>
                  <span>15+</span>
                  <small>Years of advisory experience</small>
                </div>
                <div>
                  <span>24/7</span>
                  <small>Client responsiveness</small>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-block intro-block">
        <div className="section-header narrow">
          <span className="eyebrow eyebrow-dark">Our commitment</span>
          <h2>Precision in counsel. Clarity in every decision.</h2>
        </div>
        <div className="intro-grid">
          <div className="intro-copy">
            <p>
              We combine legal depth with strategic understanding so clients can move forward with
              confidence. Whether you are building a business, resolving a dispute, or protecting
              your family’s future, our work is grounded in integrity, responsiveness, and results.
            </p>
          </div>
          <div className="intro-metrics">
            <div>
              <span>280+</span>
              <small>matters guided</small>
            </div>
            <div>
              <span>98%</span>
              <small>client retention</small>
            </div>
            <div>
              <span>1:1</span>
              <small>attentive counsel</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="eyebrow eyebrow-dark">Practice areas</span>
            <h2>Focused legal support across the matters that matter most.</h2>
          </div>
          <Link to="/practice-areas" className="text-link">
            View all services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="card-grid four-up">
          {practiceAreas.map(({ icon: Icon, title, text }) => (
            <article key={title} className="feature-card">
              <div className="feature-icon">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block why-us">
        <div className="section-header narrow">
          <span className="eyebrow eyebrow-dark">Why choose us</span>
          <h2>Client-first legal strategy built for modern realities.</h2>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={reason} className="reason-item">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block team-preview-block">
        <div className="section-header">
          <div>
            <span className="eyebrow eyebrow-dark">Our team</span>
            <h2>Experienced counsel with a calm, strategic approach.</h2>
          </div>
          <Link to="/team" className="text-link">
            Meet the team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="team-grid">
          {teamPreview.map((member) => (
            <article key={member.name} className="team-card">
              <img src={member.image} alt={member.name} />
              <div className="team-copy">
                <h3>{member.name}</h3>
                <span>{member.title}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block quote-block">
        <div className="quote-card">
          <div className="quote-icon">
            <Quote size={20} aria-hidden="true" />
          </div>
          <p>
            “REX Law Firm brought clarity to a difficult commercial dispute and helped us resolve it
            with confidence, speed, and professionalism. Their advice was strategic from day one.”
          </p>
          <div className="quote-author">
            <strong>James O’Donnell</strong>
            <span>Managing Director, Meridian Holdings</span>
          </div>
        </div>
      </section>

      <section className="section-block cta-panel">
        <div>
          <span className="eyebrow eyebrow-light">Start with a conversation</span>
          <h2>Protect what matters most with counsel you can trust.</h2>
        </div>
        <Link to="/contact" className="btn btn-light">
          Book a Consultation
        </Link>
      </section>
    </main>
  );
}
