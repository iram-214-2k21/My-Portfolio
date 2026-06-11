"use client";
import { useState } from "react";

const CONTACTS = [
  { type: "email",    label: "Email",    value: "irumshafiq2@gmail.com",       href: "mailto:irumshafiq2@gmail.com",                      span: false },
  { type: "phone",    label: "Phone",    value: "03087298031",                 href: "tel:03087298031",                                    span: false },
  { type: "location", label: "Location", value: "Multan, Pakistan",            href: null,                                                 span: false },
  { type: "github",   label: "GitHub",   value: "iram-214-2k21",               href: "https://github.com/iram-214-2k21",                   span: false },
  { type: "linkedin", label: "LinkedIn", value: "linkedin.com/in/iram-shafiq", href: "https://www.linkedin.com/in/iram-shafiq-5ab6042b4/", span: true  },
];

const iconStyle = { width: 18, height: 18, display: "block" };

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, stroke: "currentColor" }}>
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" />
      <polyline points="2,6 12,13 22,6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ ...iconStyle, stroke: "currentColor" }}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.59 3.4 2 2 0 0 1 3.56 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" style={iconStyle}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" style={iconStyle}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" style={iconStyle}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" style={{ width: 14, height: 14, stroke: "currentColor", display: "block" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function ContactIcon({ type }: { type: string }) {
  if (type === "email")    return <EmailIcon />;
  if (type === "phone")    return <PhoneIcon />;
  if (type === "location") return <LocationIcon />;
  if (type === "github")   return <GithubIcon />;
  if (type === "linkedin") return <LinkedinIcon />;
  return null;
}

function ContactCard({ item }: { item: typeof CONTACTS[number] }) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <div
      className={`contact-card-inner ${hovered ? "contact-card-hovered" : ""}`}
      onMouseEnter={() => item.href ? setHovered(true) : undefined}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`contact-card-icon ${hovered ? "contact-card-icon-hovered" : ""}`}>
        <ContactIcon type={item.type} />
      </div>
      <div className="contact-card-text">
        <div className="contact-card-label">{item.label}</div>
        <div className="contact-card-value">{item.value}</div>
      </div>
      {item.href && (
        <div className={`contact-card-arrow ${hovered ? "contact-card-arrow-hovered" : ""}`}>
          <ArrowIcon />
        </div>
      )}
    </div>
  );

  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>
        {inner}
      </a>
    );
  }
  return <div>{inner}</div>;
}

export default function Contact() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .contact-page {
          min-height: 100vh;
          width: 100%;
          background: #0a0f1e;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 7rem 6rem 5rem;
          box-sizing: border-box;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
          color: #e8eaf6;
        }

        .contact-page::before {
          content: '';
          position: absolute;
          top: -120px;
          left: -120px;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(108,142,245,0.12) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .contact-page::after {
          content: '';
          position: absolute;
          bottom: -140px;
          right: 60px;
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, rgba(79,209,197,0.09) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .contact-wrap {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 800px;
        }

        /* ── HEADER ── */
        .contact-eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .contact-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.4rem, 2.2vw, 1.8rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0 0 0.5rem;
        }

        /* ── HERO ROW ── */
        .contact-hero-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .contact-big-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .contact-big-line {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(2rem, 5vw, 3.8rem);
          font-weight: 700;
          color: #e8eaf6;
          letter-spacing: -0.02em;
          line-height: 0.95;
        }

        .contact-big-line-outline {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(2rem, 5vw, 3.8rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 0.95;
          -webkit-text-stroke: 1.5px rgba(108,142,245,0.6);
          color: transparent;
        }

        .contact-side-info {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          max-width: 280px;
        }

        .contact-divider {
          width: 1px;
          height: 70px;
          background: linear-gradient(to bottom, transparent, rgba(108,142,245,0.35), transparent);
          flex-shrink: 0;
        }

        .contact-side-text {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .contact-avail-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          width: fit-content;
          padding: 0.3rem 0.85rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
          color: #8ba4f8;
          background: rgba(108,142,245,0.08);
          border: 1px solid rgba(108,142,245,0.28);
        }

        .contact-avail-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4fd1c5;
          box-shadow: 0 0 6px rgba(79,209,197,0.7);
          animation: pulse-dot 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes pulse-dot {
          0%, 100% { box-shadow: 0 0 6px rgba(79,209,197,0.6); }
          50%       { box-shadow: 0 0 12px rgba(79,209,197,0.9); }
        }

        .contact-side-desc {
          font-size: 0.85rem;
          line-height: 1.7;
          color: #5a6489;
          margin: 0;
        }

        /* ── CARDS GRID ── */
        .contact-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 0.75rem;
        }

        .contact-card-inner {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.95rem 1.1rem;
          border-radius: 14px;
          background: rgba(108,142,245,0.05);
          border: 1px solid rgba(99,120,200,0.15);
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
          cursor: default;
        }

        .contact-card-hovered {
          background: rgba(108,142,245,0.09);
          border-color: rgba(108,142,245,0.38);
          transform: translateY(-2px);
          cursor: pointer;
        }

        .contact-card-icon {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border-radius: 10px;
          background: rgba(108,142,245,0.08);
          border: 1px solid rgba(99,120,200,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5a6489;
          transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
          flex-shrink: 0;
        }

        .contact-card-icon-hovered {
          color: #8ba4f8;
          border-color: rgba(108,142,245,0.35);
          background: rgba(108,142,245,0.12);
        }

        .contact-card-text {
          min-width: 0;
          flex: 1;
        }

        .contact-card-label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #3a4060;
          margin-bottom: 3px;
        }

        .contact-card-value {
          font-size: 0.85rem;
          color: #9aa3c2;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .contact-card-arrow {
          color: #3a4060;
          flex-shrink: 0;
          transition: color 0.2s ease;
        }

        .contact-card-arrow-hovered {
          color: #8ba4f8;
        }

        /* ── FOOTER LINE ── */
        .contact-footer-line {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 2.5rem;
        }

        .contact-footer-rule {
          flex: 1;
          height: 1px;
        }

        .contact-footer-rule-left  { background: linear-gradient(90deg, rgba(108,142,245,0.25), transparent); }
        .contact-footer-rule-right { background: linear-gradient(90deg, transparent, rgba(79,209,197,0.2)); }

        .contact-footer-text {
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #3a4060;
          white-space: nowrap;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .contact-page { padding: 5rem 2rem 4rem; }
          .contact-hero-row { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
          .contact-side-info { max-width: 100%; }
        }
      `}</style>

      <section className="contact-page">
        <div className="contact-wrap">

          {/* Header */}
          <p className="contact-eyebrow">Get In Touch</p>
          <h2 className="contact-heading">Contact Me</h2>

          {/* Hero row */}
          <div className="contact-hero-row">
            <div className="contact-big-text">
              <span className="contact-big-line">LET&apos;S</span>
              <span className="contact-big-line-outline">TALK.</span>
            </div>

            <div className="contact-side-info">
              <div className="contact-divider" />
              <div className="contact-side-text">
                <span className="contact-avail-badge">
                  <span className="contact-avail-dot" />
                  Open to opportunities
                </span>
                <p className="contact-side-desc">
                  Have a project in mind? Let&apos;s build something great together.
                </p>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="contact-cards-grid">
            {CONTACTS.map((item, i) => (
              <ContactCard key={i} item={item} />
            ))}
          </div>

          {/* Footer line */}
          <div className="contact-footer-line">
            <div className="contact-footer-rule contact-footer-rule-left" />
            <span className="contact-footer-text">Iram Shafiq · 2025</span>
            <div className="contact-footer-rule contact-footer-rule-right" />
          </div>

        </div>
      </section>
    </>
  );
}
