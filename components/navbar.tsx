"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contacts" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2.5rem;
          height: 64px;
          background: rgba(5, 8, 22, 0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          font-family: 'DM Sans', sans-serif;
        }

        .navbar-logo {
          font-family: 'Syne', sans-serif;
          font-size: 1.4rem;
          font-weight: 800;
          color: #ffffff;
          text-decoration: none;
          letter-spacing: -0.5px;
          z-index: 101;
        }

        .navbar-logo span {
          color: #4f8ef7;
        }

        /* ── Desktop Links ── */
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .navbar-links li a {
          position: relative;
          padding: 0.4rem 0.85rem;
          font-size: 0.92rem;
          font-weight: 500;
          color: rgba(255,255,255,0.65);
          text-decoration: none;
          border-radius: 6px;
          transition: color 0.2s ease;
          display: block;
        }

        .navbar-links li a::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: #4f8ef7;
          border-radius: 2px;
          transition: width 0.25s ease;
        }

        .navbar-links li a:hover { color: #ffffff; }
        .navbar-links li a.active { color: #4f8ef7; }
        .navbar-links li a.active::after { width: 60%; }

        /* ── Theme Toggle ── */
        .theme-toggle {
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 999px;
          padding: 4px;
        }

        .theme-btn {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          transition: background 0.2s ease, transform 0.2s ease;
          background: transparent;
          color: rgba(255,255,255,0.5);
        }

        .theme-btn.active-theme {
          background: rgba(255,255,255,0.12);
          color: #ffffff;
        }

        .theme-btn:hover { transform: scale(1.1); }

        /* ── Hamburger ── */
        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          z-index: 101;
        }

        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        /* X animation when open */
        .hamburger.open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .hamburger.open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* ── Mobile Dropdown Menu ── */
        .mobile-menu {
          display: none;
          position: fixed;
          top: 64px;
          left: 0;
          right: 0;
          background: rgba(5, 8, 22, 0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          flex-direction: column;
          padding: 1rem 0;
          z-index: 99;
          animation: slideDown 0.25s ease forwards;
        }

        .mobile-menu.open {
          display: flex;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .mobile-menu a {
          padding: 0.85rem 2.5rem;
          font-size: 1rem;
          font-weight: 500;
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.2s ease, background 0.2s ease;
          border-left: 3px solid transparent;
        }

        .mobile-menu a:hover {
          color: #ffffff;
          background: rgba(255,255,255,0.04);
        }

        .mobile-menu a.active {
          color: #4f8ef7;
          border-left: 3px solid #4f8ef7;
          background: rgba(79, 142, 247, 0.06);
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .navbar-links { display: none; }
          .hamburger    { display: flex; }
        }
      `}</style>

      {/* ── Main Navbar ── */}
      <nav className="navbar">
        <Link href="/" className="navbar-logo">
         IRAM<span></span>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={activeLink === link.name ? "active" : ""}
                onClick={() => setActiveLink(link.name)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Side: Theme Toggle + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {mounted && (
            <div className="theme-toggle">
              <button
                className={`theme-btn ${theme === "light" ? "active-theme" : ""}`}
                onClick={() => setTheme("light")}
                aria-label="Light mode"
              >
                ☀️
              </button>
              <button
                className={`theme-btn ${theme === "dark" ? "active-theme" : ""}`}
                onClick={() => setTheme("dark")}
                aria-label="Dark mode"
              >
                🌙
              </button>
            </div>
          )}

          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* ── Mobile Dropdown ── */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={activeLink === link.name ? "active" : ""}
            onClick={() => {
              setActiveLink(link.name);
              setMenuOpen(false);
            }}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </>
  );
}
