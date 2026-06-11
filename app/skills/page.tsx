"use client";
import { useState } from "react";

type Skill = {
  number: string;
  title: string;
  desc: string;
  tags: string[];
  highlight: boolean;
  icon: React.ReactNode;
};

const TailwindIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12 6C9.33 6 7.67 7.33 7 10c1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.09 2.15 4.6 2.15C19.67 12 21.33 10.67 22 8c-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.51 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 17.85 9.49 19 12 19c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.51 12 7 12z"/>
  </svg>
);

const NextJsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747C23.208 5.01 20.01 1.193 15.739.292 14.785.102 14.104.036 13.036.005 12.731 0 11.772 0 11.572 0z"/>
  </svg>
);

const GitIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.6.18-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const PostgreSQLIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M17.128 0a10.134 10.134 0 0 0-2.755.403l-.063.02A10.922 10.922 0 0 0 12.6.258C11.89.238 11.19.284 10.518.4c-.217-.132-.436-.217-.655-.27C8.34-.178 6.474.268 4.996 1.282 3.75 2.143 2.66 3.666 2.084 5.49c-.42 1.337-.693 3.14-.218 5.006a12.16 12.16 0 0 0 1.368 3.148 9.4 9.4 0 0 0 2.051 2.33c.668.529 1.33.84 1.955.947.302.053.6.065.887.032.258-.03.527-.1.776-.22.255.346.49.71.72 1.086.39.634.745 1.235 1.062 1.82.303.556.626 1.116.97 1.58.157.21.364.47.644.62.16.085.34.13.535.13.18 0 .368-.04.534-.12.348-.17.57-.464.69-.81.12-.345.153-.77.143-1.264-.02-.98-.207-2.295-.37-3.534a6.04 6.04 0 0 1 1.02.378c.52.257 1.016.598 1.448 1.02.853.825 1.385 1.946 1.394 3.572.004.705-.06 1.43-.217 2.157a.756.756 0 0 0 .56.894.76.76 0 0 0 .9-.555c.173-.796.25-1.613.244-2.396-.013-2.04-.725-3.536-1.876-4.648-.566-.548-1.22-.983-1.906-1.294a9.213 9.213 0 0 0-1.516-.507c-.093-.596-.21-1.184-.345-1.763a12.777 12.777 0 0 0 2.021-.987c1.75-1.07 2.87-2.45 3.228-4.064.4-1.798-.13-3.594-1.13-4.905A5.448 5.448 0 0 0 17.128 0z"/>
  </svg>
);

const MongoDBIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.707-.083-1.61-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/>
  </svg>
);

const FigmaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.026-4.49 4.515-4.49c2.489 0 4.515 2.014 4.515 4.49S10.661 24 8.172 24zm0-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.354-3.019-3.019-3.019zm7.703 0h-1.565V12.5h1.565c2.476 0 4.49 2.014 4.49 4.49S18.351 21.5 15.875 21.5zm0-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.354-3.019-3.019-3.019z"/>
  </svg>
);

const skills: Skill[] = [
  {
    number: "01",
    title: "Tailwind CSS",
    desc: "Building responsive, utility-first UIs with Tailwind CSS. Rapid prototyping, custom design systems, and pixel-perfect layouts.",
    tags: ["Responsive", "Utility-First", "Dark Mode"],
    highlight: true,
    icon: <TailwindIcon />,
  },
  {
    number: "02",
    title: "Next.js",
    desc: "Developing production-grade apps with Next.js App Router, SSR, SSG, API routes, and optimized performance.",
    tags: ["App Router", "SSR/SSG", "SEO"],
    highlight: false,
    icon: <NextJsIcon />,
  },
  {
    number: "03",
    title: "Git & GitHub",
    desc: "Version control with Git — branching, merging, pull requests, and collaborative workflows on GitHub.",
    tags: ["Branching", "PRs", "CI/CD"],
    highlight: true,
    icon: (
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <GitIcon />
        <GitHubIcon />
      </div>
    ),
  },
  {
    number: "04",
    title: "PostgreSQL",
    desc: "Relational database design with PostgreSQL — complex queries, joins, indexing, and schema management.",
    tags: ["SQL", "Relational", "Indexing"],
    highlight: false,
    icon: <PostgreSQLIcon />,
  },
  {
    number: "05",
    title: "MongoDB",
    desc: "NoSQL database management with MongoDB — flexible schema design, aggregation pipelines, and Mongoose ODM.",
    tags: ["NoSQL", "Mongoose", "Aggregation"],
    highlight: true,
    icon: <MongoDBIcon />,
  },
  {
    number: "06",
    title: "UI/UX Design",
    desc: "Designing intuitive user experiences with Figma — wireframes, prototypes, design systems, and user-centered interfaces.",
    tags: ["Figma", "Prototyping", "Design Systems"],
    highlight: false,
    icon: <FigmaIcon />,
  },
];

export default function Skills() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .skills-page {
          min-height: 100vh;
          width: 100%;
          background: #0a0f1e;
          padding: 7rem 6rem 5rem;
          box-sizing: border-box;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
          color: #e8eaf6;
        }

        .skills-page::before {
          content: '';
          position: absolute;
          top: -100px;
          left: -100px;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(108,142,245,0.12) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .skills-page::after {
          content: '';
          position: absolute;
          bottom: -120px;
          right: 60px;
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, rgba(79,209,197,0.09) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .skills-inner {
          position: relative;
          z-index: 10;
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ── HEADER ── */
        .skills-eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #4fd1c5;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .skills-heading {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.3rem, 2vw, 1.7rem);
          font-weight: 600;
          color: #e8eaf6;
          margin: 0 0 3rem;
        }

        /* ── GRID ── */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          border: 1px solid rgba(99,120,200,0.15);
          border-radius: 20px;
          overflow: hidden;
        }

        .skill-cell {
          padding: 2rem 2.2rem;
          border-bottom: 1px solid rgba(99,120,200,0.15);
          border-right: 1px solid rgba(99,120,200,0.15);
          position: relative;
          cursor: default;
          transition: background 0.25s ease;
          background: transparent;
        }

        .skill-cell:nth-child(even) {
          border-right: none;
        }

        .skill-cell:nth-last-child(-n+2) {
          border-bottom: none;
        }

        .skill-cell-hovered {
          background: rgba(108,142,245,0.07);
        }

        /* Number */
        .skill-number {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          font-variant-numeric: tabular-nums;
          margin-bottom: 0.8rem;
        }

        .skill-number-highlight { color: #6c8ef5; }
        .skill-number-normal    { color: #4fd1c5; }

        /* Title row */
        .skill-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.8rem;
          margin-bottom: 0.7rem;
        }

        .skill-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: #e8eaf6;
          margin: 0;
          transition: color 0.2s ease;
          line-height: 1.3;
        }

        .skill-title-hovered { color: #a5b8ff; }

        .skill-arrow {
          width: 34px;
          height: 34px;
          min-width: 34px;
          border-radius: 50%;
          border: 1px solid rgba(99,120,200,0.2);
          background: rgba(108,142,245,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5a6489;
          transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .skill-arrow-hovered {
          border-color: rgba(108,142,245,0.5);
          background: rgba(108,142,245,0.12);
          color: #8ba4f8;
          transform: scale(1.1);
        }

        .skill-arrow svg {
          width: 14px;
          height: 14px;
        }

        /* Tags */
        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-bottom: 1rem;
        }

        .skill-tag {
          font-size: 0.7rem;
          font-weight: 500;
          padding: 0.2rem 0.65rem;
          border-radius: 999px;
          border: 1px solid rgba(99,120,200,0.2);
          color: #5a6489;
          background: rgba(108,142,245,0.04);
          transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
          letter-spacing: 0.02em;
        }

        .skill-tag-hovered {
          color: #8ba4f8;
          border-color: rgba(108,142,245,0.38);
          background: rgba(108,142,245,0.08);
        }

        /* Icon + desc */
        .skill-body {
          display: flex;
          align-items: flex-start;
          gap: 0.8rem;
        }

        .skill-icon {
          flex-shrink: 0;
          margin-top: 2px;
          color: rgba(99,120,200,0.35);
          transition: color 0.2s ease;
        }

        .skill-icon-hovered-indigo { color: #6c8ef5; }
        .skill-icon-hovered-teal   { color: #4fd1c5; }

        .skill-desc {
          font-size: 0.85rem;
          line-height: 1.7;
          color: #5a6489;
          margin: 0;
        }

        /* Bottom accent line on hover */
        .skill-line {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          width: 0;
          background: linear-gradient(90deg, #6c8ef5, #4fd1c5);
          transition: width 0.4s ease;
        }

        .skill-line-active { width: 100%; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .skills-page { padding: 5rem 2rem 4rem; }
          .skills-grid { grid-template-columns: 1fr; }
          .skill-cell { border-right: none !important; }
          .skill-cell:nth-last-child(-n+2) { border-bottom: 1px solid rgba(99,120,200,0.15); }
          .skill-cell:last-child { border-bottom: none; }
        }
      `}</style>

      <section className="skills-page">
        <div className="skills-inner">

          {/* Header */}
          <p className="skills-eyebrow">What I do</p>
          <h2 className="skills-heading">My Skills</h2>

          {/* Grid */}
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const isHovered = hovered === i;
              const accentClass = skill.highlight ? "skill-number-highlight" : "skill-number-normal";
              const iconHoverClass = skill.highlight ? "skill-icon-hovered-indigo" : "skill-icon-hovered-teal";

              return (
                <div
                  key={i}
                  className={`skill-cell ${isHovered ? "skill-cell-hovered" : ""}`}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Number */}
                  <p className={`skill-number ${accentClass}`}>{skill.number}</p>

                  {/* Title + arrow */}
                  <div className="skill-title-row">
                    <h3 className={`skill-title ${isHovered ? "skill-title-hovered" : ""}`}>
                      {skill.title}
                    </h3>
                    <div className={`skill-arrow ${isHovered ? "skill-arrow-hovered" : ""}`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="skill-tags">
                    {skill.tags.map((tag) => (
                      <span key={tag} className={`skill-tag ${isHovered ? "skill-tag-hovered" : ""}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Icon + desc */}
                  <div className="skill-body">
                    <div className={`skill-icon ${isHovered ? iconHoverClass : ""}`}>
                      {skill.icon}
                    </div>
                    <p className="skill-desc">{skill.desc}</p>
                  </div>

                  {/* Hover bottom line */}
                  <div className={`skill-line ${isHovered ? "skill-line-active" : ""}`} />
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
}
