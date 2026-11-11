import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  concern: string;
  message: string;
};

const initialForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  concern: "",
  message: "",
};

function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof FormState, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function validate(values: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!values.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!values.concern.trim()) nextErrors.concern = "Please select an area of legal concern.";
    if (!values.message.trim())
      nextErrors.message = "Please tell us a little more about your matter.";

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(initialForm);
  }

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Contact</span>
          <h1>Let’s start with a confidential conversation.</h1>
          <p>
            Share a few details about your matter and our team will reach out to arrange an initial
            consultation. All submissions are treated with discretion.
          </p>
        </div>
      </section>

      <section className="contact-layout page-shell">
        <div className="contact-card">
          <span className="eyebrow eyebrow-dark">Get in touch</span>
          <h2>Professional legal support tailored to your next step.</h2>
          <p>
            We welcome enquiries from businesses, individuals, and families seeking strategic legal
            advice and confident representation.
          </p>

          <ul className="contact-info-list">
            <li>
              <MapPin size={18} aria-hidden="true" />
              <span>10 King Street, Suite 310, New York, NY 10012</span>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <span>+1 (212) 555-0198</span>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <span>hello@rexlawfirm.com</span>
            </li>
            <li>
              <Clock3 size={18} aria-hidden="true" />
              <span>Monday to Friday · 9:00 AM – 6:00 PM</span>
            </li>
          </ul>
        </div>

        <div className="form-card">
          <span className="eyebrow eyebrow-dark">Book a consultation</span>
          <h2>Request a confidential call.</h2>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  value={form.fullName}
                  onChange={(event) => handleChange("fullName", event.target.value)}
                  placeholder="Your full name"
                />
                <span className="form-error">{errors.fullName ?? ""}</span>
              </div>

              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  placeholder="you@example.com"
                />
                <span className="form-error">{errors.email ?? ""}</span>
              </div>

              <div className="field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  value={form.phone}
                  onChange={(event) => handleChange("phone", event.target.value)}
                  placeholder="(555) 123-4567"
                />
                <span className="form-error">{errors.phone ?? ""}</span>
              </div>

              <div className="field">
                <label htmlFor="concern">Area of Legal Concern</label>
                <select
                  id="concern"
                  value={form.concern}
                  onChange={(event) => handleChange("concern", event.target.value)}
                >
                  <option value="">Select a matter</option>
                  <option value="Corporate and Commercial Law">Corporate and Commercial Law</option>
                  <option value="Business Advisory">Business Advisory</option>
                  <option value="Contract Drafting">Contract Drafting</option>
                  <option value="Real Estate and Property Law">Real Estate and Property Law</option>
                  <option value="Litigation and Dispute Resolution">
                    Litigation and Dispute Resolution
                  </option>
                  <option value="Family Law">Family Law</option>
                  <option value="Employment and Labour Law">Employment and Labour Law</option>
                  <option value="Regulatory Compliance">Regulatory Compliance</option>
                </select>
                <span className="form-error">{errors.concern ?? ""}</span>
              </div>

              <div className="field full">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(event) => handleChange("message", event.target.value)}
                  placeholder="Tell us about your matter..."
                />
                <span className="form-error">{errors.message ?? ""}</span>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit Inquiry
              </button>
              <span className="disclaimer">
                Submitting this form does not create a lawyer-client relationship or guarantee legal
                representation.
              </span>
            </div>

            {submitted ? (
              <div className="form-success">
                <ShieldCheck
                  size={18}
                  aria-hidden="true"
                  style={{ marginRight: "8px", verticalAlign: "middle" }}
                />
                Your inquiry has been recorded. A member of our team will be in touch shortly.
              </div>
            ) : null}
          </form>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});
