"use client";
import { useEffect, useRef } from "react";

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cgpaRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!cgpaRef.current) return;
    const target = 7.98;
    let current = 0;
    const duration = 1500;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              if (cgpaRef.current) {
                cgpaRef.current.textContent = current.toFixed(2);
              }
            }, stepTime);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(cgpaRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="work" ref={sectionRef}>
      <div className="section-head reveal">
        <div>
          <div className="section-eyebrow">
            <span className="num">01</span> Selected Work
          </div>
          <h2 className="section-title">
            Projects that <span className="italic">show the thinking</span>
          </h2>
        </div>
        <p className="section-desc">
          Each project starts with a question and ends with a measurable result. These are
          the ones that taught me the most.
        </p>
      </div>

      <div className="bento">
        <article className="bento-card large reveal tilt-card">
          <div className="card-visual" />
          <div className="card-top">
            <div className="card-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <span className="card-tag">Python · Pandas</span>
          </div>
          <div>
            <h3>EDA — Sales Dataset Analysis</h3>
            <p>
              Cleaned and explored a retail sales dataset using Python (Pandas, Matplotlib).
              Identified top-performing regions and seasonal trends to support inventory
              decisions. The analysis surfaced patterns that weren&apos;t visible in raw
              spreadsheets.
            </p>
            <span className="card-metric">📊 12% insight accuracy improvement</span>
          </div>
        </article>

        <article className="bento-card medium reveal tilt-card">
          <div className="card-top">
            <div className="card-icon">
              <i className="fas fa-brain"></i>
            </div>
            <span className="card-tag">scikit-learn</span>
          </div>
          <div>
            <h3>Student Performance Predictor</h3>
            <p>
              Built a linear regression model to predict exam scores from study hours and
              attendance.
            </p>
            <span className="card-metric">🎯 R² = 0.82</span>
          </div>
        </article>

        <div className="bento-card small cert reveal tilt-card" id="cert">
          <div className="card-top">
            <div className="card-icon">
              <i className="fas fa-certificate"></i>
            </div>
            <span className="card-tag">Verified</span>
          </div>
          <div>
            <h3>Data Science Certification</h3>
            <p>
              The Ultimate Job Ready Data Science Course — CodeWithHarry, completed 22 June
              2026.
            </p>
            <div className="cert-id">
              ID: CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-4KEV9Z60
            </div>
          </div>
        </div>

        <article className="bento-card wide reveal tilt-card">
          <div className="card-top">
            <div className="card-icon">
              <i className="fas fa-database"></i>
            </div>
            <span className="card-tag">MySQL</span>
          </div>
          <div>
            <h3>BCA Coursework — Database Design</h3>
            <p>
              Designed normalized schemas and wrote SQL queries for academic projects.
              Covered joins, aggregation, and basic optimization.
            </p>
            <span className="card-metric">🗄️ 3NF compliant schemas</span>
          </div>
        </article>

        <div className="bento-card medium skills-card reveal tilt-card" id="skills">
          <div className="card-top">
            <div className="card-icon">
              <i className="fas fa-tools"></i>
            </div>
            <span className="card-tag">Toolkit</span>
          </div>
          <div>
            <h3>Skills</h3>
            <div className="skill-pills">
              {[
                "Python",
                "Pandas",
                "NumPy",
                "Matplotlib",
                "scikit-learn",
                "SQL / MySQL",
                "C++ / C",
                "Java",
                "HTML / CSS",
                "Git",
                "MS Excel",
                "Jupyter",
              ].map((skill) => (
                <span key={skill} className="pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bento-card small stats-card reveal tilt-card">
          <div className="big-num" ref={cgpaRef}>
            0.00
          </div>
          <div className="big-lbl">Current CGPA</div>
        </div>

        <article className="bento-card small reveal tilt-card">
          <div className="card-top">
            <div className="card-icon">
              <i className="fas fa-laptop-code"></i>
            </div>
            <span className="card-tag">HTML · CSS</span>
          </div>
          <div>
            <h3>Personal Portfolio</h3>
            <p>
              Built from scratch with clean typography, smooth animations, and a focused
              dark theme.
            </p>
            <span className="card-metric">⚡ 100% hand-coded</span>
          </div>
        </article>
      </div>
    </section>
  );
}