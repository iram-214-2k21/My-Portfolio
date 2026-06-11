"use client";

import Link from "next/link";

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        /* ===== MIDNIGHT INK PALETTE =====
           Background:  #0a0f1e (deepest), #0f1629 (sections), #131c35 (cards)
           Surface:     #1a2444 (elevated), #1e2a4a (hover)
           Border:      rgba(99,120,200,0.18) default, rgba(99,120,200,0.38) hover
           Accent 1:    #6c8ef5 (indigo-blue)
           Accent 2:    #4fd1c5 (teal)
           Text:        #e8eaf6 (primary), #9aa3c2 (secondary), #5a6489 (muted)
           Glow:        rgba(108,142,245,0.22)
        ================================= */

        .hero-section {
          min-height: 100vh;
          width: 100%;
          background: #0a0f1e;
          display: flex;
          align-items: center;
          padding: 0 6rem;
          padding-top: 64px;
          position: relative;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: -120px;
          left: -120px;
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, rgba(108,142,245,0.14) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .hero-section::after {
          content: '';
          position: absolute;
          bottom: -160px;
          right: 80px;
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, rgba(79,209,197,0.1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .hero-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 3rem;
        }

        .hero-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
          animation: fadeInLeft 0.8s ease forwards;
        }

        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          padding: 0.35rem 1rem;
          border: 1px solid rgba(108,142,245,0.3);
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 500;
          color: #8ba4f8;
          letter-spacing: 0.04em;
          background: rgba(108,142,245,0.08);
        }

        .hero-name {
          font-family: Arial, sans-serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 600;
          line-height: 1.2;
          color: #e8eaf6;
          margin: 0;
        }

        .hero-name .accent {
          color: #6c8ef5;
        }

        .hero-title {
          font-family: Arial, sans-serif;
          font-size: clamp(1.2rem, 2.5vw, 1.6rem);
          font-weight: 700;
          color: #c5cce8;
          margin: 0;
        }

        .hero-desc {
          font-size: 0.97rem;
          line-height: 1.75;
          color: #6b7599;
          max-width: 440px;
          margin: 0;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.75rem;
          background: #6c8ef5;
          color: #ffffff;
          font-size: 0.95rem;
          font-weight: 600;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
          font-family: 'DM Sans', sans-serif;
          box-shadow: 0 4px 20px rgba(108,142,245,0.3);
        }

        .btn-primary:hover {
          background: #5a7de8;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(108,142,245,0.42);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 0.75rem 1.75rem;
          background: transparent;
          color: #c5cce8;
          font-size: 0.95rem;
          font-weight: 600;
          border-radius: 8px;
          border: 1.5px solid rgba(108,142,245,0.3);
          text-decoration: none;
          transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
          font-family: Arial, sans-serif;
        }

        .btn-secondary:hover {
          border-color: rgba(108,142,245,0.65);
          background: rgba(108,142,245,0.07);
          transform: translateY(-2px);
        }

        .hero-socials {
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }

        .social-icon {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5a6489;
          transition: color 0.2s ease, transform 0.2s ease;
          text-decoration: none;
        }

        .social-icon:hover {
          color: #8ba4f8;
          transform: translateY(-3px);
        }

        .social-icon svg {
          width: 22px;
          height: 22px;
          fill: currentColor;
        }

        .hero-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          animation: fadeInRight 0.8s ease 0.2s both;
        }

        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(30px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .hero-image-card {
          position: relative;
          width: 300px;
          height: 380px;
          border-radius: 24px;
          border: 1.5px solid rgba(108,142,245,0.35);
          background: rgba(108,142,245,0.07);
          box-shadow:
            0 0 40px rgba(108,142,245,0.18),
            0 0 80px rgba(79,209,197,0.08),
            inset 0 0 40px rgba(108,142,245,0.04);
          overflow: hidden;
          backdrop-filter: blur(4px);
        }

        .hero-image-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .orbit-ring {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          border: 1px dashed rgba(108,142,245,0.18);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: spin 18s linear infinite;
          pointer-events: none;
        }

        .orbit-ring::after {
          content: '';
          position: absolute;
          top: -4px;
          left: 50%;
          width: 8px;
          height: 8px;
          background: #4fd1c5;
          border-radius: 50%;
          box-shadow: 0 0 10px #4fd1c5;
        }

        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to   { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @media (max-width: 900px) {
          .hero-section {
            padding: 80px 2rem 3rem;
          }
          .hero-container {
            flex-direction: column-reverse;
            text-align: center;
            gap: 3rem;
          }
          .hero-left {
            align-items: center;
          }
          .hero-desc {
            text-align: center;
          }
          .hero-image-card {
            width: 240px;
            height: 300px;
          }
          .orbit-ring {
            width: 330px;
            height: 330px;
          }
          .hero-buttons {
            justify-content: center;
            flex-direction: column;
            align-items: center;
          }
          .btn-primary,
          .btn-secondary {
            width: 100%;
            max-width: 280px;
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>

      <section className="hero-section">
        <div className="hero-container">

          {/* LEFT */}
          <div className="hero-left">
            <span className="hero-badge">Full Stack Developer</span>
            <h1 className="hero-name">
              Iram <span className="accent">Shafiq</span>
            </h1>
            <h2 className="hero-title">Full Stack Developer</h2>
            <p className="hero-desc">
              I build modern, responsive and scalable web applications
              with MERN stack and bring ideas to life on the web.
            </p>
            <div className="hero-buttons">
              <Link href="/projects" className="btn-primary">
                View My Work →
              </Link>
              <Link href="/contacts" className="btn-secondary">
                Contact Me
              </Link>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/iram-214-2k21" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/iram-shafiq-5ab6042b4/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-right">
            <div className="orbit-ring" />
            <div className="hero-image-card">
              <img
                src="/image.jpeg"
                alt="Profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "20px"
                }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <style>{`
        .about-section {
          width: 100%;
          background: #0f1629;
          padding: 5rem 6rem;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .about-section::before {
          content: '';
          position: absolute;
          top: 50%;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(79,209,197,0.1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          transform: translateY(-50%);
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 4rem;
        }

        .about-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
        }

        .about-label {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
        }

        /* ── CHANGED: DM Sans, smaller, lighter weight ── */
        .about-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.4rem, 2.2vw, 1.8rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0;
          line-height: 1.2;
        }

        .about-desc {
          font-size: 0.97rem;
          line-height: 1.8;
          color: #6b7599;
          max-width: 420px;
          margin: 0;
        }

        .btn-cv {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          width: fit-content;
          padding: 0.75rem 1.75rem;
          background: transparent;
          color: #c5cce8;
          font-size: 0.95rem;
          font-weight: 600;
          border-radius: 8px;
          border: 1.5px solid rgba(108,142,245,0.35);
          text-decoration: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }

        .btn-cv:hover {
          border-color: #6c8ef5;
          background: rgba(108,142,245,0.1);
          transform: translateY(-2px);
        }

        .about-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .info-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(108,142,245,0.05);
          border: 1px solid rgba(99,120,200,0.15);
          border-radius: 14px;
          padding: 1rem 1.4rem;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .info-card:hover {
          border-color: rgba(108,142,245,0.35);
          background: rgba(108,142,245,0.09);
        }

        .info-icon {
          width: 42px;
          height: 42px;
          min-width: 42px;
          background: rgba(108,142,245,0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #8ba4f8;
        }

        .info-icon svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .info-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .info-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #c5cce8;
          letter-spacing: 0.01em;
        }

        .info-value {
          font-size: 0.88rem;
          color: #5a6489;
        }

        .availability-dot {
          width: 10px;
          height: 10px;
          min-width: 10px;
          border-radius: 50%;
          background: #4fd1c5;
          box-shadow: 0 0 8px rgba(79,209,197,0.6);
          animation: pulse-teal 2s ease-in-out infinite;
        }

        @keyframes pulse-teal {
          0%, 100% { box-shadow: 0 0 8px rgba(79,209,197,0.6); }
          50% { box-shadow: 0 0 16px rgba(79,209,197,0.9); }
        }

        @media (max-width: 900px) {
          .about-section {
            padding: 3rem 2rem;
          }
          .about-container {
            flex-direction: column;
            gap: 2.5rem;
          }
          .about-left {
            align-items: center;
            text-align: center;
          }
          .about-desc {
            text-align: center;
          }
        }
      `}</style>

      <section className="about-section">
        <div className="about-container">
          <div className="about-left">
            <span className="about-label">About Me</span>
            <h2 className="about-heading">About Me</h2>
            <p className="about-desc">
              I'm Iram Shafiq, a passionate Full Stack Developer
              specializing in the MERN stack. I love building
              beautiful, functional and user-friendly web
              applications that solve real-world problems.
            </p>
            <a href="/Iram CV.docx" download="Iram CV.docx" className="btn-cv">
              Download CV
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>

          <div className="about-right">
            <div className="info-card">
              <div className="info-icon">
                <svg viewBox="0 0 24 24"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
              </div>
              <div className="info-text">
                <span className="info-label">Name</span>
                <span className="info-value">Iram Shafiq</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </div>
              <div className="info-text">
                <span className="info-label">Email</span>
                <span className="info-value">irumshafiq2@gmail.com</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              </div>
              <div className="info-text">
                <span className="info-label">Location</span>
                <span className="info-value">Pakistan</span>
              </div>
            </div>

            <div className="info-card">
              <div className="availability-dot" />
              <div className="info-text">
                <span className="info-label">Availability</span>
                <span className="info-value">Available for work</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <style>{`
        .skills-section {
          width: 100%;
          background: #0a0f1e;
          padding: 5rem 6rem;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .skills-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(108,142,245,0.12) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          transform: translateY(-50%);
        }

        .skills-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        .skills-label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        /* ── CHANGED: DM Sans, smaller, lighter weight ── */
        .skills-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.3rem, 2vw, 1.7rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0 0 3rem;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1.2rem;
        }

        .skill-card {
          background: rgba(108,142,245,0.05);
          border: 1px solid rgba(99,120,200,0.15);
          border-radius: 18px;
          padding: 2rem 1.4rem 1.4rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
        }

        .skill-card:hover {
          border-color: rgba(108,142,245,0.4);
          background: rgba(108,142,245,0.09);
          transform: translateY(-4px);
        }

        .skill-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skill-name {
          font-weight: 600;
          font-size: 1rem;
          color: #e8eaf6;
          text-align: center;
          margin: 0;
        }

        .skill-sub {
          font-size: 0.8rem;
          color: #5a6489;
          text-align: center;
          margin-top: -0.5rem;
        }

        .skill-bar-track {
          width: 100%;
          height: 4px;
          background: rgba(99,120,200,0.15);
          border-radius: 99px;
          overflow: hidden;
          margin-top: 0.4rem;
        }

        .skill-bar-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 1.2s cubic-bezier(.4,0,.2,1);
        }

        @media (max-width: 900px) {
          .skills-section { padding: 3rem 2rem; }
        }
      `}</style>

      <section className="skills-section">
        <div className="skills-inner">
          <p className="skills-label">My Skills</p>
          <h2 className="skills-heading">Technologies I Work With</h2>
          <div className="skills-grid">

            <div className="skill-card">
              <div className="skill-icon">
                <svg viewBox="0 0 32 32" width="56" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 2C16 2 9 9.5 9 18.5C9 23.2 12.1 27 16 28C19.9 27 23 23.2 23 18.5C23 9.5 16 2 16 2Z" fill="#4fd1c5"/>
                  <path d="M16 2V28" stroke="#38b2ac" strokeWidth="1.2"/>
                  <ellipse cx="16" cy="28" rx="2.5" ry="2" fill="#38b2ac"/>
                </svg>
              </div>
              <p className="skill-name">MongoDB</p>
              <p className="skill-sub">Database</p>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: '88%', background: 'linear-gradient(90deg,#4fd1c5,#38b2ac)' }} />
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon">
                <svg viewBox="0 0 40 40" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" fill="#131c35"/>
                  <path d="M13 28V13L28 28" stroke="#8ba4f8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  <line x1="22" y1="13" x2="22" y2="22" stroke="#8ba4f8" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <p className="skill-name">Next.js</p>
              <p className="skill-sub">Framework</p>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: '85%', background: 'linear-gradient(90deg,#8ba4f8,#6c8ef5)' }} />
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon">
                <svg viewBox="0 0 54 33" width="64" height="40" xmlns="http://www.w3.org/2000/svg">
                  <path d="M27 0C19.8 0 15.3 3.6 13.5 10.8C16.2 7.2 19.35 5.85 22.95 6.75C25.004 7.263 26.472 8.754 28.097 10.403C30.744 13.09 33.808 16.2 40.5 16.2C47.7 16.2 52.2 12.6 54 5.4C51.3 9 48.15 10.35 44.55 9.45C42.496 8.937 41.028 7.446 39.403 5.797C36.756 3.11 33.692 0 27 0ZM13.5 16.2C6.3 16.2 1.8 19.8 0 27C2.7 23.4 5.85 22.05 9.45 22.95C11.504 23.463 12.972 24.954 14.597 26.603C17.244 29.29 20.308 32.4 27 32.4C34.2 32.4 38.7 28.8 40.5 21.6C37.8 25.2 34.65 26.55 31.05 25.65C28.996 25.137 27.528 23.646 25.903 21.997C23.256 19.31 20.192 16.2 13.5 16.2Z" fill="#4fd1c5"/>
                </svg>
              </div>
              <p className="skill-name">Tailwind CSS</p>
              <p className="skill-sub">Styling</p>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: '87%', background: 'linear-gradient(90deg,#4fd1c5,#38b2ac)' }} />
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon">
                <svg viewBox="0 0 40 40" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
                  <rect x="8" y="6" width="16" height="28" rx="3" fill="#6c8ef5"/>
                  <rect x="16" y="6" width="16" height="20" rx="3" fill="#8ba4f8"/>
                </svg>
              </div>
              <p className="skill-name">Payload CMS</p>
              <p className="skill-sub">CMS</p>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: '72%', background: 'linear-gradient(90deg,#6c8ef5,#8ba4f8)' }} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <style>{`
        .projects-section {
          width: 100%;
          background: #0f1629;
          padding: 5rem 6rem;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .projects-section::before {
          content: '';
          position: absolute;
          bottom: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(108,142,245,0.1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .projects-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        .projects-top-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .projects-label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        /* ── CHANGED: DM Sans, smaller, lighter weight ── */
        .projects-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.3rem, 2vw, 1.7rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0;
        }

        .btn-view-all {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.65rem 1.4rem;
          background: transparent;
          color: #c5cce8;
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: 8px;
          border: 1.5px solid rgba(108,142,245,0.3);
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
          white-space: nowrap;
        }

        .btn-view-all:hover {
          border-color: rgba(108,142,245,0.6);
          background: rgba(108,142,245,0.08);
          transform: translateY(-2px);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.4rem;
        }

        .project-card {
          background: rgba(108,142,245,0.05);
          border: 1px solid rgba(99,120,200,0.15);
          border-radius: 18px;
          overflow: hidden;
          transition: border-color 0.25s ease, transform 0.25s ease, background 0.25s ease;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          border-color: rgba(108,142,245,0.38);
          background: rgba(108,142,245,0.08);
          transform: translateY(-5px);
        }

        .project-preview {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: #0d1228;
          overflow: hidden;
          border-bottom: 1px solid rgba(99,120,200,0.12);
        }

        .browser-bar {
          width: 100%;
          height: 22px;
          background: rgba(108,142,245,0.08);
          display: flex;
          align-items: center;
          padding: 0 10px;
          gap: 5px;
          box-sizing: border-box;
          flex-shrink: 0;
        }

        .browser-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .browser-bar-url {
          flex: 1;
          height: 10px;
          background: rgba(108,142,245,0.1);
          border-radius: 4px;
          margin: 0 8px;
        }

        .project-preview-link {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 30px;
          height: 30px;
          background: rgba(108,142,245,0.85);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.2s ease;
          text-decoration: none;
          z-index: 2;
        }

        .project-card:hover .project-preview-link {
          opacity: 1;
        }

        .project-preview-link svg {
          width: 14px;
          height: 14px;
          stroke: #fff;
          fill: none;
        }

        .project-body {
          padding: 1.4rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          flex: 1;
        }

        .project-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #e8eaf6;
          margin: 0;
        }

        .project-desc {
          font-size: 0.88rem;
          line-height: 1.65;
          color: #5a6489;
          margin: 0;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.4rem;
        }

        .tag {
          padding: 0.25rem 0.75rem;
          background: rgba(108,142,245,0.1);
          border: 1px solid rgba(108,142,245,0.22);
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
          color: #8ba4f8;
        }

        @media (max-width: 900px) {
          .projects-section { padding: 3rem 2rem; }
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="projects-section">
        <div className="projects-inner">
          <div className="projects-top-row">
            <div>
              <p className="projects-label">My Projects</p>
              <h2 className="projects-heading">Featured Projects</h2>
            </div>
            <Link href="/projects" className="btn-view-all">
              View All Projects →
            </Link>
          </div>

          <div className="projects-grid">

            <div className="project-card">
              <div className="project-preview">
                <div className="browser-bar">
                  <div className="browser-dot" style={{ background: '#ff5f57' }} />
                  <div className="browser-dot" style={{ background: '#febc2e' }} />
                  <div className="browser-dot" style={{ background: '#28c840' }} />
                  <div className="browser-bar-url" />
                </div>
                <div style={{ padding: 0, overflow: 'hidden', height: 'calc(100% - 22px)' }}>
                  <img src="image1.png" alt="Company Portfolio Website preview" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <a href="#" className="project-preview-link" aria-label="View project">
                  <svg viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
              <div className="project-body">
                <h3 className="project-title">Company Portfolio Website</h3>
                <p className="project-desc">A modern, animated company portfolio showcasing services, team, and work — built for performance and visual impact.</p>
                <div className="project-tags">
                  <span className="tag">Next.js</span>
                  <span className="tag">Tailwind</span>
                  <span className="tag">Payload CMS</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-preview">
                <div className="browser-bar">
                  <div className="browser-dot" style={{ background: '#ff5f57' }} />
                  <div className="browser-dot" style={{ background: '#febc2e' }} />
                  <div className="browser-dot" style={{ background: '#28c840' }} />
                  <div className="browser-bar-url" />
                </div>
                <div style={{ padding: 0, overflow: 'hidden', height: 'calc(100% - 22px)' }}>
                  <img src="image3.png" alt="Jobs Application Tracker preview" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <a href="#" className="project-preview-link" aria-label="View project">
                  <svg viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" stroke="#fff" fill="none">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
              <div className="project-body">
                <h3 className="project-title">Jobs Application Tracker</h3>
                <p className="project-desc">Track job applications with status updates, interview stages, and deadline reminders — all in one clean dashboard.</p>
                <div className="project-tags">
                  <span className="tag">MERN</span>
                  <span className="tag">Tailwind</span>
                  <span className="tag">JWT</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-preview">
                <div className="browser-bar">
                  <div className="browser-dot" style={{ background: '#ff5f57' }} />
                  <div className="browser-dot" style={{ background: '#febc2e' }} />
                  <div className="browser-dot" style={{ background: '#28c840' }} />
                  <div className="browser-bar-url" />
                </div>
                <div style={{ padding: 0, overflow: 'hidden', height: 'calc(100% - 22px)' }}>
                  <img src="image2.png" alt="Children Learning Platform preview" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <a href="#" className="project-preview-link" aria-label="View project">
                  <svg viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" stroke="#fff" fill="none">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
              <div className="project-body">
                <h3 className="project-title">Children Learning Platform</h3>
                <p className="project-desc">An interactive e-learning platform for kids with quizzes, progress tracking, and gamified lessons.</p>
                <div className="project-tags">
                  <span className="tag">Next.js</span>
                  <span className="tag">Tailwind</span>
                  <span className="tag">MongoDB</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <style>{`
        .contact-section {
          width: 100%;
          background: #0a0f1e;
          padding: 5rem 6rem;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .contact-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: -120px;
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, rgba(79,209,197,0.1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          transform: translateY(-50%);
        }

        .contact-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          gap: 5rem;
          align-items: flex-start;
        }

        .contact-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .contact-label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
        }

        /* ── CHANGED: DM Sans, smaller, lighter weight ── */
        .contact-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.4rem, 2.2vw, 1.8rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0;
          line-height: 1.2;
        }

        .contact-desc {
          font-size: 0.95rem;
          line-height: 1.75;
          color: #6b7599;
          margin: 0 0 0.8rem;
          max-width: 340px;
        }

        .contact-info-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .contact-info-item {
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }

        .contact-info-icon {
          width: 38px;
          height: 38px;
          min-width: 38px;
          background: rgba(108,142,245,0.08);
          border: 1px solid rgba(99,120,200,0.18);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #8ba4f8;
        }

        .contact-info-icon svg {
          width: 17px;
          height: 17px;
          fill: currentColor;
        }

        .contact-info-text {
          font-size: 0.92rem;
          color: #9aa3c2;
        }
          .contact-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.cright-card {
  background: rgba(108,142,245,0.05);
  border: 1px solid rgba(99,120,200,0.18);
  border-radius: 18px;
  padding: 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.cright-card-title {
  font-size: 1rem;
  font-weight: 600;
  color: #e8eaf6;
  margin: 0;
}

.cright-copy-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  background: rgba(108,142,245,0.08);
  border: 1px solid rgba(99,120,200,0.18);
  border-radius: 10px;
  padding: 0.75rem 1rem;
}

.cright-copy-email {
  font-size: 0.88rem;
  color: #9aa3c2;
  word-break: break-all;
}

.cright-copy-btn {
  background: rgba(108,142,245,0.12);
  border: 1px solid rgba(108,142,245,0.28);
  border-radius: 7px;
  padding: 0.35rem 0.75rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: #8ba4f8;
  cursor: pointer;
  white-space: nowrap;
  font-family: 'DM Sans', sans-serif;
  transition: background 0.2s ease;
}

.cright-copy-btn:hover {
  background: rgba(108,142,245,0.22);
}

.cright-socials {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.cright-social-link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  border: 1px solid rgba(99,120,200,0.15);
  background: transparent;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.cright-social-link:hover {
  border-color: rgba(108,142,245,0.38);
  background: rgba(108,142,245,0.07);
  transform: translateX(4px);
}

.cright-social-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(108,142,245,0.1);
}

.cright-social-icon svg {
  width: 18px;
  height: 18px;
  fill: #8ba4f8;
}

.cright-social-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.cright-social-name {
  font-size: 0.88rem;
  font-weight: 600;
  color: #c5cce8;
}

.cright-social-handle {
  font-size: 0.78rem;
  color: #5a6489;
}

.cright-avail-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: rgba(79,209,197,0.07);
  border: 1px solid rgba(79,209,197,0.25);
  width: fit-content;
}

.cright-avail-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4fd1c5;
  box-shadow: 0 0 8px rgba(79,209,197,0.7);
  animation: pulse-teal 2s ease-in-out infinite;
  flex-shrink: 0;
}

.cright-avail-text {
  font-size: 0.82rem;
  font-weight: 500;
  color: #4fd1c5;
}

.cright-stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.cright-stat {
  background: rgba(108,142,245,0.05);
  border: 1px solid rgba(99,120,200,0.15);
  border-radius: 12px;
  padding: 1rem 0.8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  text-align: center;
}

.cright-stat-num {
  font-size: 1.3rem;
  font-weight: 700;
  color: #8ba4f8;
  line-height: 1;
}

.cright-stat-label {
  font-size: 0.72rem;
  color: #5a6489;
  line-height: 1.3;
}

        .site-footer {
          width: 100%;
          background: #0a0f1e;
          border-top: 1px solid rgba(99,120,200,0.15);
          padding: 1.6rem 6rem;
          box-sizing: border-box;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .footer-copy {
          font-size: 0.88rem;
          color: #3a4060;
          text-align: center;
        }

        .scroll-top-btn {
          position: absolute;
          right: 6rem;
          top: 50%;
          transform: translateY(-50%);
          width: 38px;
          height: 38px;
          background: rgba(108,142,245,0.08);
          border: 1px solid rgba(99,120,200,0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #5a6489;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
          text-decoration: none;
        }

        .scroll-top-btn:hover {
          background: rgba(108,142,245,0.18);
          color: #8ba4f8;
          transform: translateY(calc(-50% - 2px));
        }

        .scroll-top-btn svg {
          width: 18px;
          height: 18px;
          stroke: currentColor;
          fill: none;
        }

        @media (max-width: 900px) {
          .contact-section { padding: 3rem 2rem; }
          .contact-inner { flex-direction: column; gap: 2.5rem; }
          .contact-desc { max-width: 100%; }
          .site-footer { padding: 1.6rem 2rem; }
          .scroll-top-btn { right: 2rem; }
        }
      `}</style>

      <section className="contact-section">
        <div className="contact-inner">
          <div className="contact-left">
            <span className="contact-label">Contact Me</span>
            <h2 className="contact-heading">Get In Touch</h2>
            <p className="contact-desc">Have a project in mind or want to work together? Feel free to send me a message.</p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <span className="contact-info-text">irumshafiq2@gmail.com</span>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.29 21 3 13.71 3 4.5a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>
                </div>
                <span className="contact-info-text">03087298031</span>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                </div>
                <span className="contact-info-text">Pakistan</span>
              </div>
            </div>
          </div>
          <div className="contact-right">

  {/* Let's Work Together card */}
  <div className="cright-card">
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <p className="cright-card-title">Let&apos;s Work Together</p>
      <span className="cright-avail-badge">
        <span className="cright-avail-dot" />
        <span className="cright-avail-text">Available</span>
      </span>
    </div>

    {/* Email copy */}
    <div className="cright-copy-row">
      <span className="cright-copy-email">irumshafiq2@gmail.com</span>
      <button
        className="cright-copy-btn"
        onClick={() => {
          navigator.clipboard.writeText('irumshafiq2@gmail.com');
          const btn = document.getElementById('copy-btn-text');
          if (btn) { btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = 'Copy'; }, 2000); }
        }}
      >
        <span id="copy-btn-text">Copy</span>
      </button>
    </div>

    {/* Social links */}
    <div className="cright-socials">
      <a href="https://github.com/iram-214-2k21" target="_blank" rel="noopener noreferrer" className="cright-social-link">
        <div className="cright-social-icon">
          <svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
        </div>
        <div className="cright-social-text">
          <span className="cright-social-name">GitHub</span>
          <span className="cright-social-handle">iram-214-2k21</span>
        </div>
      </a>

      <a href="https://www.linkedin.com/in/iram-shafiq-5ab6042b4/" target="_blank" rel="noopener noreferrer" className="cright-social-link">
        <div className="cright-social-icon">
          <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </div>
        <div className="cright-social-text">
          <span className="cright-social-name">LinkedIn</span>
          <span className="cright-social-handle">iram-shafiq</span>
        </div>
      </a>
    </div>
  </div>

  {/* Stats row */}
  <div className="cright-stats-row">
    <div className="cright-stat">
      <span className="cright-stat-num">10+</span>
      <span className="cright-stat-label">Projects Done</span>
    </div>
    <div className="cright-stat">
      <span className="cright-stat-num">1+</span>
      <span className="cright-stat-label">Years Exp.</span>
    </div>
    <div className="cright-stat">
      <span className="cright-stat-num">5+</span>
      <span className="cright-stat-label">Tech Stack</span>
    </div>
  </div>

</div>
        </div>
      </section>

      <footer className="site-footer">
        <p className="footer-copy">© 2025 Iram Shafiq. All rights reserved.</p>
        <button
          className="scroll-top-btn"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
        </button>
      </footer>
    </>
  );
}
