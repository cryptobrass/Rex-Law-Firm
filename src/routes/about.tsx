import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

const values = [
  {
    title: "Integrity",
    text: "We lead with honesty, sound judgment, and a strong sense of accountability.",
  },
  {
    title: "Excellence",
    text: "We pursue precise legal work, strategic thinking, and consistently high standards.",
  },
  {
    title: "Confidentiality",
    text: "We protect client trust through discreet, careful, and responsible handling of information.",
  },
  {
    title: "Professionalism",
    text: "We act with courtesy, respect, and composure in every situation and interaction.",
  },
  {
    title: "Client Commitment",
    text: "We remain focused on client needs, outcomes, and long-term confidence.",
  },
];

const steps = [
  {
    num: "01",
    title: "Understand",
    text: "We listen carefully to your legal position, objectives, and practical concerns.",
  },
  {
    num: "02",
    title: "Assess",
    text: "We review the legal issues, risks, and strategic opportunities with clarity.",
  },
  {
    num: "03",
    title: "Advise",
    text: "We provide a tailored legal approach designed around your priorities and constraints.",
  },
];

function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">About us</span>
          <h1>Thoughtful counsel built on trust, clarity, and experience.</h1>
          <p>
            REX LAW FIRM was founded to provide measured, client-focused legal support rooted in
            strategic thinking, professionalism, and practical advocacy.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="split-layout">
          <div className="story-panel">
            <span className="eyebrow eyebrow-dark">Our story</span>
            <h2>A modern law practice with a disciplined approach.</h2>
            <p>
              We believe legal guidance should do more than explain the rules. It should help
              clients make strong decisions with confidence, minimize uncertainty, and move forward
              with clarity.
            </p>
            <p>
              Our team combines legal experience with business awareness, ensuring every matter is
              addressed with both technical precision and practical judgment. We work closely with
              clients to understand what is at stake and build a path that fits their real-world
              circumstances.
            </p>
          </div>

          <div className="office-figure">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
              alt="Lawyers collaborating in a modern office"
            />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="split-layout">
          <div className="values-panel">
            <span className="eyebrow eyebrow-dark">Mission & vision</span>
            <h2>To deliver reasoned counsel that protects and advances client interests.</h2>
            <p>
              Our mission is to help clients navigate legal complexity with clear guidance,
              confident representation, and strategic solutions that align with their goals.
            </p>
            <div className="values-list">
              {values.map(({ title, text }) => (
                <div key={title} className="value-item">
                  <span>
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="approach-panel">
            <span className="eyebrow eyebrow-dark">Our approach</span>
            <h2>Strategy, clarity, and practical execution.</h2>
            <div className="approach-grid">
              {steps.map(({ num, title, text }) => (
                <div key={num} className="approach-step">
                  <span>{num}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingBottom: "110px" }}>
        <div className="cta-panel" style={{ marginTop: 0, marginBottom: 0 }}>
          <div>
            <span className="eyebrow eyebrow-light">Let’s discuss your matter</span>
            <h2>Confident legal planning starts with the right conversation.</h2>
          </div>
          <Link to="/contact" className="btn btn-light">
            Book a Consultation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/about")({
  component: AboutPage,
});
