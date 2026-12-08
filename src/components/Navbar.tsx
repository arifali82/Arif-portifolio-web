"use client";
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";

const links = [
  { href: "#work", label: "Work" },
  { href: "#cert", label: "Cert" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { toggleTheme } = useTheme();

  return (
    <>
      <nav className="nav">
        <a href="#top" className="nav-logo">
          <span className="star">✦</span> Arif Ali
        </a>
        <div className="nav-right">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <button
            className="menu-toggle"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <i className="fas fa-bars"></i>
          </button>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <span className="knob">
              <i className="fas fa-moon" aria-hidden="true"></i>
              <i className="fas fa-sun" aria-hidden="true"></i>
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`mobile-overlay ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      />
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <i className="fas fa-times"></i>
        </button>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label === "Cert" ? "Certification" : link.label}
          </a>
        ))}
      </div>
    </>
  );
}