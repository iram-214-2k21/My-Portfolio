"use client";
import { useState } from "react";

type TabName = "Experience" | "Education" | "Skills" | "About me";

type Item = {
  period: string;
  title: string;
  place: string;
  highlight: boolean;
};

type TabData = {
  heading: string;
  desc: string;
  items: Item[];
};

const tabs: TabName[] = ["Experience", "Education", "Skills", "About me"];

const experienceData: Item[] = [
  { period: "2025 – Present", title: "Full Stack Developer", place: "Hibit", highlight: true },
  { period: "Summer 2024", title: "Full-Stack Intern", place: "Web Design Studio", highlight: true },
  { period: "2023 – 2024", title: "Full-Stack Intern", place: "SyntexHub", highlight: false },
  { period: "2022 – 2023", title: "Front-End Developer Intern", place: "VelzoSoft", highlight: false },
];

const educationData: Item[] = [
  { period: "2021 – 2025", title: "BS Computer Science", place: "NFC Institute of Engineering & Technology", highlight: true },
  { period: "2019 – 2021", title: "FSc Pre-Medical", place: "City College of Science and Commerce, Multan", highlight: false },
];

const skillsData: Item[] = [
  { period: "Frontend", title: "React / Next.js", place: "Tailwind, HTML, CSS", highlight: true },
  { period: "Backend", title: "Node.js / Express", place: "REST APIs, MongoDB", highlight: true },
  { period: "Tools", title: "Git & GitHub", place: "VS Code, Figma", highlight: false },
  { period: "Other", title: "Problem Solving", place: "DSA, Algorithms", highlight: false },
];

const aboutData: Item[] = [
  { period: "Location", title: "Multan, Pakistan", place: "Open to Remote & Hybrid", highlight: true },
  { period: "Languages", title: "Urdu & English", place: "Fluent in both", highlight: false },
];

const tabContent: Record<TabName, TabData> = {
  Experience: {
    heading: "My experience",
    desc: "I've worked across startups and studios, building full-stack web applications and leading frontend development with the MERN stack.",
    items: experienceData,
  },
  Education: {
    heading: "My education",
    desc: "A strong academic foundation in Computer Science combined with hands-on learning and self-driven projects.",
    items: educationData,
  },
  Skills: {
    heading: "My skills",
    desc: "Proficient in modern web technologies. I build scalable, responsive, and user-friendly applications.",
    items: skillsData,
  },
  "About me": {
    heading: "About me",
    desc: "I'm Iram Shafiq, a Full Stack Developer passionate about crafting modern web experiences with the MERN stack. I love clean code and elegant UI.",
    items: aboutData,
  },
};

export default function About() {
  const [activeTab, setActiveTab] = useState<TabName>("Experience");
  const content: TabData = tabContent[activeTab];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .about-page {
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

        .about-page::before {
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

        .about-page::after {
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

        .about-grid {
          position: relative;
          z-index: 10;
          max-width: 1100px;
          width: 100%;
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 3.5rem;
          align-items: start;
        }

        /* ── LEFT PANEL ── */
        .left-panel {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .left-eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
          margin-bottom: 0.3rem;
        }

        .left-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.4rem, 2.2vw, 1.8rem);
          font-weight: 600;
          color: #e8eaf6;
          line-height: 1.25;
          margin: 0;
        }

        .left-desc {
          font-size: 0.92rem;
          line-height: 1.75;
          color: #6b7599;
          margin: 0.6rem 0 0;
        }

        /* ── TAB NAV ── */
        .tab-nav {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .tab-btn {
          position: relative;
          padding: 0.7rem 1.1rem;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          border: none;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .tab-btn-inactive {
          background: rgba(108,142,245,0.05);
          color: #5a6489;
          border: 1px solid rgba(99,120,200,0.15);
        }

        .tab-btn-inactive:hover {
          background: rgba(108,142,245,0.09);
          color: #c5cce8;
          border-color: rgba(108,142,245,0.3);
          transform: translateX(3px);
        }

        .tab-btn-active {
          background: #6c8ef5;
          color: #ffffff;
          border: 1px solid transparent;
          box-shadow: 0 4px 20px rgba(108,142,245,0.32);
        }

        .tab-btn-active:hover {
          background: #5a7de8;
          transform: translateX(3px);
        }

        .tab-dot {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 6px;
          height: 6px;
          background: #ffffff;
          border-radius: 50%;
        }

        /* ── RIGHT PANEL ── */
        .right-panel {
          display: flex;
          flex-direction: column;
        }

        .right-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.3rem, 2vw, 1.65rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0 0 0.4rem;
        }

        .right-desc {
          font-size: 0.9rem;
          color: #6b7599;
          line-height: 1.75;
          margin: 0 0 1.8rem;
          max-width: 480px;
        }

        /* ── CARDS GRID ── */
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .item-card {
          background: rgba(108,142,245,0.05);
          border: 1px solid rgba(99,120,200,0.15);
          border-radius: 16px;
          padding: 1.3rem 1.4rem;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
          cursor: default;
        }

        .item-card:hover {
          border-color: rgba(108,142,245,0.38);
          background: rgba(108,142,245,0.09);
          transform: translateY(-3px);
        }

        .item-period {
          font-size: 0.74rem;
          font-family: 'DM Sans', monospace;
          font-weight: 600;
          letter-spacing: 0.03em;
        }

        .item-period-highlight {
          color: #6c8ef5;
        }

        .item-period-normal {
          color: #4fd1c5;
        }

        .item-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: #e8eaf6;
          margin: 0.35rem 0 0;
          line-height: 1.35;
        }

        .item-card:hover .item-title {
          color: #c5d0ff;
        }

        .item-place {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          margin-top: 0.6rem;
          font-size: 0.8rem;
          color: #5a6489;
        }

        .item-place-dot {
          width: 5px;
          height: 5px;
          min-width: 5px;
          border-radius: 50%;
          background: rgba(99,120,200,0.5);
          transition: background 0.2s ease;
        }

        .item-card:hover .item-place-dot {
          background: #6c8ef5;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .about-page {
            padding: 5rem 2rem 4rem;
          }
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .cards-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="about-page">
        <div className="about-grid">

          {/* LEFT */}
          <div className="left-panel">
            <div>
              <p className="left-eyebrow">Portfolio</p>
              <h2 className="left-heading">Why hire me?</h2>
              <p className="left-desc">
                I build modern, responsive and scalable web applications
                with MERN stack and bring ideas to life on the web.
              </p>
            </div>

            <nav className="tab-nav">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`tab-btn ${activeTab === tab ? "tab-btn-active" : "tab-btn-inactive"}`}
                >
                  {tab}
                  {activeTab === tab && <span className="tab-dot" />}
                </button>
              ))}
            </nav>
          </div>

          {/* RIGHT */}
          <div className="right-panel">
            <h3 className="right-heading">{content.heading}</h3>
            <p className="right-desc">{content.desc}</p>

            <div className="cards-grid">
              {content.items.map((item, i) => (
                <div key={i} className="item-card">
                  <span className={`item-period ${item.highlight ? "item-period-highlight" : "item-period-normal"}`}>
                    {item.period}
                  </span>
                  <h4 className="item-title">{item.title}</h4>
                  <p className="item-place">
                    <span className="item-place-dot" />
                    {item.place}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
