'use client';
import { useState } from 'react';

const projects = [
  {
    number: 'PROJECT 01',
    title: ['Company ', 'Portfolio', ' Website'],
    desc: 'A modern, animated company portfolio built with Next.js and Payload CMS. Features dynamic content management, smooth scroll animations, and fully responsive layouts. Designed to showcase services, team members, and case studies with a strong visual identity. Optimized for performance with fast load times and SEO-friendly structure.',
    tags: ['Next.js', 'Tailwind CSS', 'Payload CMS'],
    image: 'image4.png',
  },
  {
    number: 'PROJECT 02',
    title: ['Jobs ', 'Application', ' Tracker'],
    desc: 'A full-stack job application management tool built on the MERN stack. Users can add, update, and track applications across multiple stages — applied, interview, offer, and rejected. Includes JWT-based authentication, protected routes, and a clean dashboard with status filters. Deadline reminders help users stay organized throughout the hiring process.',
    tags: ['MERN Stack', 'Tailwind CSS', 'JWT Auth'],
    image: 'image5.png',
  },
  {
    number: 'PROJECT 03',
    title: ['Children ', 'Learning', ' Platform'],
    desc: "An engaging e-learning platform designed for young learners with interactive quizzes, animated lessons, and gamified progress tracking. Built with Next.js and MongoDB, the platform supports multiple subjects with age-appropriate content. Parents can monitor their child's progress through a dedicated dashboard, and teachers can upload custom learning material.",
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB'],
    image: 'image6.png',
  },
];

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const total = projects.length;
  const next = () => setCurrent((current + 1) % total);
  const prev = () => setCurrent((current - 1 + total) % total);
  const p = projects[current];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .projects-page {
          min-height: 100vh;
          width: 100%;
          background: #0f1629;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 7rem 6rem 5rem;
          box-sizing: border-box;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .projects-page::before {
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

        .projects-page::after {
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

        .projects-wrap {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1100px;
        }

        /* ── HEADER ── */
        .proj-eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .proj-main-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.3rem, 2vw, 1.7rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0 0 2.8rem;
        }

        /* ── SLIDE ── */
        .proj-slide {
          display: flex;
          align-items: center;
          gap: 4rem;
          animation: projFadeIn 0.4s ease forwards;
        }

        @keyframes projFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* LEFT */
        .proj-left {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .proj-number {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #6c8ef5;
          text-transform: uppercase;
        }

        .proj-title {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.5rem, 2.8vw, 2.2rem);
          font-weight: 700;
          color: #e8eaf6;
          line-height: 1.2;
          margin: 0;
        }

        .proj-title-accent {
          color: #6c8ef5;
        }

        .proj-desc {
          font-size: 0.9rem;
          line-height: 1.8;
          color: #6b7599;
          margin: 0;
          max-width: 480px;
        }

        .proj-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .proj-tag {
          font-size: 0.75rem;
          font-weight: 500;
          color: #8ba4f8;
          background: rgba(108,142,245,0.1);
          border: 1px solid rgba(108,142,245,0.22);
          border-radius: 999px;
          padding: 0.25rem 0.8rem;
        }

        /* RIGHT IMAGE */
        .proj-right {
          flex-shrink: 0;
          width: 460px;
        }

        .proj-image-wrap {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(108,142,245,0.25);
          background: #0a0f1e;
          box-shadow:
            0 24px 60px rgba(0,0,0,0.45),
            0 0 60px rgba(108,142,245,0.08);
          aspect-ratio: 16/10;
        }

        .proj-browser-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 24px;
          background: rgba(108,142,245,0.06);
          border-bottom: 1px solid rgba(99,120,200,0.12);
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 0 12px;
          z-index: 2;
        }

        .proj-browser-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        .proj-image-wrap img {
          width: 100%;
          height: calc(100% - 24px);
          object-fit: cover;
          margin-top: 24px;
          display: block;
          transition: transform 0.5s ease;
        }

        .proj-image-wrap:hover img {
          transform: scale(1.04);
        }

        /* ── CONTROLS ── */
        .proj-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 2.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        /* Dots */
        .proj-dots {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .proj-dot {
          height: 5px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: width 0.3s ease, background 0.3s ease;
          padding: 0;
        }

        .proj-dot-active {
          width: 22px;
          background: #6c8ef5;
        }

        .proj-dot-inactive {
          width: 5px;
          background: rgba(99,120,200,0.25);
        }

        .proj-dot-inactive:hover {
          background: rgba(108,142,245,0.5);
        }

        /* Counter + arrows */
        .proj-right-controls {
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }

        .proj-counter {
          font-size: 0.88rem;
          color: #5a6489;
          font-weight: 500;
        }

        .proj-counter-current {
          color: #6c8ef5;
          font-weight: 600;
        }

        .proj-arrows {
          display: flex;
          gap: 0.5rem;
        }

        .proj-arrow-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(99,120,200,0.2);
          background: rgba(108,142,245,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5a6489;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .proj-arrow-btn:hover {
          border-color: rgba(108,142,245,0.55);
          background: #6c8ef5;
          color: #ffffff;
          transform: translateY(-2px);
        }

        .proj-arrow-btn svg {
          width: 15px;
          height: 15px;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .projects-page {
            padding: 5rem 2rem 4rem;
          }
          .proj-slide {
            flex-direction: column-reverse;
            gap: 2.5rem;
          }
          .proj-left {
            align-items: center;
            text-align: center;
          }
          .proj-desc { max-width: 100%; }
          .proj-tags { justify-content: center; }
          .proj-right { width: 100%; }
          .proj-main-heading { text-align: center; }
          .proj-eyebrow { text-align: center; display: block; }
        }
      `}</style>

      <section className="projects-page">
        <div className="projects-wrap">

          {/* Header */}
          <p className="proj-eyebrow">My Projects</p>
          <h2 className="proj-main-heading">Featured Projects</h2>

          {/* Slide */}
          <div className="proj-slide" key={current}>

            {/* Left */}
            <div className="proj-left">
              <p className="proj-number">{p.number}</p>
              <h3 className="proj-title">
                {p.title[0]}
                <span className="proj-title-accent">{p.title[1]}</span>
                {p.title[2]}
              </h3>
              <p className="proj-desc">{p.desc}</p>
              <div className="proj-tags">
                {p.tags.map((tag) => (
                  <span key={tag} className="proj-tag">{tag}</span>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="proj-right">
              <div className="proj-image-wrap">
                <div className="proj-browser-bar">
                  <div className="proj-browser-dot" style={{ background: '#ff5f57' }} />
                  <div className="proj-browser-dot" style={{ background: '#febc2e' }} />
                  <div className="proj-browser-dot" style={{ background: '#28c840' }} />
                </div>
                <img src={p.image} alt={p.title.join('')} />
              </div>
            </div>

          </div>

          {/* Controls */}
          <div className="proj-controls">

            {/* Dots */}
            <div className="proj-dots">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`proj-dot ${i === current ? 'proj-dot-active' : 'proj-dot-inactive'}`}
                  aria-label={`Go to project ${i + 1}`}
                />
              ))}
            </div>

            {/* Counter + arrows */}
            <div className="proj-right-controls">
              <span className="proj-counter">
                <span className="proj-counter-current">{String(current + 1).padStart(2, '0')}</span>
                {' / '}
                {String(total).padStart(2, '0')}
              </span>
              <div className="proj-arrows">
                <button className="proj-arrow-btn" onClick={prev} aria-label="Previous project">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button className="proj-arrow-btn" onClick={next} aria-label="Next project">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
