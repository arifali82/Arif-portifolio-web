"use client";
import { useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useTypingEffect } from "@/hooks/useTypingEffect";

const typedText =
  "I'm Arif Ali — a BCA student in my 5th semester, passionate about turning raw data into decisions. Currently building practical skills in Python, SQL, and machine learning through hands-on projects.";

export default function Hero() {
  const { text } = useTypingEffect(typedText, 30);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("#gsap-hero-eyebrow", { y: 20, opacity: 0, duration: 0.8, delay: 0.2 })
        .from("#gsap-hero-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.6")
        .from("#gsap-hero-desc", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
        .from("#gsap-hero-cta", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(
          "#gsap-hero-right",
          { x: 40, opacity: 0, duration: 1, ease: "power2.out" },
          "-=0.8"
        );
    });

    return () => context.revert();
  }, []);

  return (
    <header className="hero" id="top">
      <div className="hero-left">
        <div className="hero-eyebrow" id="gsap-hero-eyebrow">
          <span className="live-dot"></span>
          BCA 5th Semester · Available for opportunities
          <span className="line"></span>
        </div>
        <h1 id="gsap-hero-title">
          Data is<br />
          <span className="italic">messy.</span><br />
          Find the<br />
          <span className="italic">signal.</span>
        </h1>
        <p className="hero-desc" id="gsap-hero-desc">
          {text}
          <span className="typing-cursor" />
        </p>
        <div className="hero-cta" id="gsap-hero-cta">
          <a href="#work" className="btn btn-primary magnetic">
            View Work <i className="fas fa-arrow-right"></i>
          </a>
          <a href="mailto:arifali87903@gmail.com" className="btn btn-download magnetic">
            <i className="fas fa-envelope"></i> Contact Me
          </a>
          <a
            href="/resume.pdf"
            download="Arif-Ali-Resume.pdf"
            className="btn btn-download magnetic"
          >
            <i className="fas fa-download"></i> Download Resume
          </a>
        </div>
      </div>

      <div className="hero-right" id="gsap-hero-right">
        <div className="hero-portrait">
          <Image
            src="/arif-ali.jpeg"
            alt="Arif Ali — Data Science Enthusiast"
            width={768}
            height={994}
            priority
          />
          <div className="portrait-label">
            <span className="name">Arif Ali</span>
            <span className="role">
              Data Science<br />BCA · 5th Sem
            </span>
          </div>
        </div>
        <div className="float-badge fb-1">
          <i className="fas fa-code"></i> Python
        </div>
        <div className="float-badge fb-2">
          <i className="fas fa-chart-pie"></i> Data Science
        </div>
        <div className="float-badge fb-3">
          <i className="fas fa-graduation-cap"></i> 7.98 CGPA
        </div>
      </div>
    </header>
  );
}