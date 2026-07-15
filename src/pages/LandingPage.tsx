import { Link } from "react-router-dom";
import { useState, type FormEvent } from "react";
import {
  Gauge,
  Droplet,
  Disc3,
  Zap,
  Settings2,
  Search,
  ShieldCheck,
  Users,
  ClipboardCheck,
  Star,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import PublicNavbar from "../components/landing/PublicNavbar";
import PublicFooter from "../components/landing/PublicFooter";
import apiClient from "../api/apiClient";
import "./LandingPage.css";

const SERVICES = [
  {
    icon: Gauge,
    color: "blue",
    title: "General Diagnostics",
    description: "Full inspection to pinpoint issues before they become expensive repairs.",
  },
  {
    icon: Droplet,
    color: "teal",
    title: "Engine & Oil Service",
    description: "Oil changes, filter replacement, and engine health checks.",
  },
  {
    icon: Disc3,
    color: "coral",
    title: "Brake Service",
    description: "Pad replacement, rotor inspection, and full brake system checks.",
  },
  {
    icon: Zap,
    color: "purple",
    title: "Electrical & Battery",
    description: "Battery testing, wiring faults, and electrical system diagnostics.",
  },
  {
    icon: Settings2,
    color: "green",
    title: "Suspension & Steering",
    description: "Shock absorbers, alignment, and steering system servicing.",
  },
  {
    icon: Search,
    color: "blue",
    title: "Pre-Purchase Inspection",
    description: "Buying a used car? We'll check it over before you commit.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ahmed Khan",
    vehicle: "Toyota Corolla",
    quote:
      "First garage that actually showed me an itemized breakdown of parts and labor. No surprises on the bill.",
    initials: "AK",
    color: "blue",
  },
  {
    name: "Sara Malik",
    vehicle: "Suzuki Alto",
    quote:
      "Booked online, got a clear timeline, and my car was ready exactly when they said it would be.",
    initials: "SM",
    color: "coral",
  },
  {
    name: "Bilal Hussain",
    vehicle: "Honda Civic",
    quote:
      "They keep a full digital history of every visit. Made it so easy to track maintenance over two years.",
    initials: "BH",
    color: "teal",
  },
];

const STATS = [
  { icon: Users, value: "3", label: "Specialist mechanics", color: "blue" },
  { icon: ClipboardCheck, value: "6", label: "Service categories", color: "teal" },
  { icon: ShieldCheck, value: "100%", label: "Jobs logged digitally", color: "purple" },
];

export default function LandingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({ full_name: "", phone: "", message: "" });

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await apiClient.post("/service-requests", formValues);
      setSubmitted(true);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Couldn't send your request right now. Please try calling us instead."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="landing">
      <PublicNavbar />

      {/* ---- Hero ---- */}
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <span className="hero__eyebrow">
              <ShieldCheck size={14} /> Trusted local garage
            </span>
            <h1 className="hero__title">
              Your vehicle's full service history, <span>tracked properly.</span>
            </h1>
            <p className="hero__subtitle">
              From oil changes to full diagnostics — every job, every part, every invoice
              recorded. No guesswork, no lost paperwork.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn-hero btn-hero--primary">
                Book a service
              </a>
              <a href="#services" className="btn-hero btn-hero--ghost">
                View services
              </a>
            </div>
          </div>

          <div className="hero__art" aria-hidden="true">
            <div className="hero__art-card hero__art-card--1">
              <Gauge size={22} />
              <span>Diagnostics complete</span>
            </div>
            <div className="hero__art-card hero__art-card--2">
              <Disc3 size={22} />
              <span>Brake service — Done</span>
            </div>
            <div className="hero__art-blob" />
          </div>
        </div>
      </section>

      {/* ---- Services ---- */}
      <section id="services" className="section">
        <div className="section__inner">
          <span className="section__eyebrow">What we do</span>
          <h2 className="section__title">Services we offer</h2>
          <div className="services-grid">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div className="service-card" key={s.title}>
                  <div className={`service-card__icon service-card__icon--${s.color}`}>
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- About ---- */}
      <section id="about" className="section section--alt">
        <div className="section__inner section__inner--split">
          <div>
            <span className="section__eyebrow">Why us</span>
            <h2 className="section__title">Straightforward, accountable service</h2>
            <p className="section__text">
              Every vehicle that comes through our shop gets a proper record — who worked
              on it, what parts were used, and what it cost. That record lives in our system
              permanently, so you can always ask for your car's history.
            </p>
            <ul className="about-list">
              <li>Transparent labor and parts pricing</li>
              <li>Certified mechanics for every job type</li>
              <li>Full digital service history per vehicle</li>
            </ul>
          </div>
          <div className="about-stats">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div className="about-stats__item" key={s.label}>
                  <div className={`about-stats__icon about-stats__icon--${s.color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="about-stats__value">{s.value}</div>
                    <div className="about-stats__label">{s.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- Testimonials ---- */}
      <section id="testimonials" className="section">
        <div className="section__inner">
          <span className="section__eyebrow">What customers say</span>
          <h2 className="section__title">Real feedback from real visits</h2>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-card__stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="testimonial-card__quote">"{t.quote}"</p>
                <div className="testimonial-card__person">
                  <span className={`testimonial-card__avatar testimonial-card__avatar--${t.color}`}>
                    {t.initials}
                  </span>
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__vehicle mono">{t.vehicle}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Contact ---- */}
      <section id="contact" className="section section--alt">
        <div className="section__inner section__inner--split">
          <div>
            <span className="section__eyebrow">Get in touch</span>
            <h2 className="section__title">Book your vehicle in</h2>
            <p className="section__text">
              Send us a message and we'll get back to you to schedule a slot. Or just call
              us directly during working hours.
            </p>
            <div className="contact-detail-row">
              <Phone size={16} /> <span className="mono">+92 300 1234567</span>
            </div>
            <div className="contact-detail-row">
              <Mail size={16} /> <span className="mono">info@gmsgarage.example</span>
            </div>
            <div className="contact-detail-row">
              <MapPin size={16} /> <span>Sector F-10, Islamabad</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            {submitted ? (
              <div className="contact-form__success">
                Thanks — we've received your message and will be in touch shortly.
              </div>
            ) : (
              <>
                <div className="entity-form__field">
                  <label className="entity-form__label">Name</label>
                  <input
                    className="entity-form__input"
                    type="text"
                    required
                    value={formValues.full_name}
                    onChange={(e) => setFormValues((v) => ({ ...v, full_name: e.target.value }))}
                  />
                </div>
                <div className="entity-form__field">
                  <label className="entity-form__label">Phone</label>
                  <input
                    className="entity-form__input"
                    type="text"
                    required
                    value={formValues.phone}
                    onChange={(e) => setFormValues((v) => ({ ...v, phone: e.target.value }))}
                  />
                </div>
                <div className="entity-form__field">
                  <label className="entity-form__label">Message</label>
                  <textarea
                    className="entity-form__input"
                    rows={4}
                    required
                    value={formValues.message}
                    onChange={(e) => setFormValues((v) => ({ ...v, message: e.target.value }))}
                  />
                </div>
                {error && <div className="entity-form__error">{error}</div>}
                <button
                  type="submit"
                  className="btn-hero btn-hero--primary contact-form__submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending…" : "Send message"}
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      {/* ---- Admin CTA strip ---- */}
      <section className="admin-cta">
        <div className="admin-cta__inner">
          <div>
            <h3>Staff member?</h3>
            <p>Access the admin dashboard to manage owners, vehicles, and service records.</p>
          </div>
          <Link to="/login" className="btn-hero btn-hero--primary">
                Go to Dashboard
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}