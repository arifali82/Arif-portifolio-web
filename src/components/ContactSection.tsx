"use client";
import { useState, useEffect, useRef } from "react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("");
  const [statusColor, setStatusColor] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("Please complete all fields before continuing.");
      setStatusColor("#ef4444");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setStatus(
      "Opening your email app. If it doesn't open, email arifali87903@gmail.com directly."
    );
    setStatusColor("var(--accent)");
    window.location.href = `mailto:arifali87903@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-inner">
        <div className="reveal">
          <div className="section-eyebrow">
            <span className="num">03</span> Contact
          </div>
          <h2 className="contact-title">
            Let&apos;s build something <span className="italic">clear.</span>
          </h2>
          <p className="contact-desc">
            I&apos;m open to internships, collaborations, and data-related projects. The fastest
            way to reach me is email — I usually reply within a day.
          </p>

          <div className="contact-links">
            <a href="mailto:arifali87903@gmail.com" className="contact-link">
              <div className="cl-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="cl-text">
                <span className="cl-label">Email</span>
                <span className="cl-value">arifali87903@gmail.com</span>
              </div>
              <i className="fas fa-arrow-right cl-arrow"></i>
            </a>

            <a href="tel:+918273619031" className="contact-link">
              <div className="cl-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="cl-text">
                <span className="cl-label">Phone</span>
                <span className="cl-value">+91 82736 19031</span>
              </div>
              <i className="fas fa-arrow-right cl-arrow"></i>
            </a>

            <a
              href="https://github.com/arifali82"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <div className="cl-icon">
                <i className="fab fa-github"></i>
              </div>
              <div className="cl-text">
                <span className="cl-label">GitHub</span>
                <span className="cl-value">github.com/arifali82</span>
              </div>
              <i className="fas fa-arrow-right cl-arrow"></i>
            </a>

            <div className="contact-link" style={{ cursor: "default" }}>
              <div className="cl-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="cl-text">
                <span className="cl-label">Location</span>
                <span className="cl-value">Firozabad, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form reveal">
          <h3>Send a message</h3>
          <p className="contact-desc">
            This form opens your email app so you can send your message directly.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="john@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Hello Arif, I'd like to talk about..."
              ></textarea>
            </div>
            <button type="submit" className="form-btn">
              Open Email App
            </button>
            <p
              role="status"
              aria-live="polite"
              style={{
                marginTop: "1rem",
                fontSize: "0.85rem",
                textAlign: "center",
                color: statusColor || "var(--accent)",
              }}
            >
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}