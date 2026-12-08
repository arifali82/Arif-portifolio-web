"use client";
import { useEffect, useRef } from "react";

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target as HTMLDivElement;
            fill.style.width = fill.getAttribute("data-width") || "0%";
            barObserver.unobserve(fill);
          }
        });
      },
      { threshold: 0.4 }
    );
    sectionRef.current?.querySelectorAll(".sem-progress .fill").forEach((el) => barObserver.observe(el));

    return () => {
      observer.disconnect();
      barObserver.disconnect();
    };
  }, []);

  return (
    <section className="section" id="education" ref={sectionRef}>
      <div className="section-head reveal">
        <div>
          <div className="section-eyebrow">
            <span className="num">02</span> Background
          </div>
          <h2 className="section-title">
            The <span className="italic">journey</span> so far
          </h2>
        </div>
        <p className="section-desc">
          From school to a BCA degree — currently in the 5th semester, with a clear focus on
          data and computing.
        </p>
      </div>

      <div className="edu-timeline">
        <div className="edu-step reveal">
          <div className="step-year">2024 — 2027</div>
          <h4>Bachelor of Computer Applications</h4>
          <div className="school">J.S. University, Shikohabad, Firozabad</div>
          <span className="score-badge">CGPA 7.98</span>
          <div className="sem-progress">
            <div className="fill" data-width="83%"></div>
          </div>
          <div className="sem-note">
            <i className="fas fa-book-open"></i> Currently in 5th semester (5/6)
          </div>
        </div>

        <div className="edu-step reveal">
          <div className="step-year">2024</div>
          <h4>Intermediate — Science</h4>
          <div className="school">Urban Public Inter College, Aligarh</div>
          <span className="score-badge">73.6%</span>
        </div>

        <div className="edu-step reveal">
          <div className="step-year">2022</div>
          <h4>Secondary Education</h4>
          <div className="school">Ideal Public School, Shikohabad</div>
          <span className="score-badge">76.8%</span>
        </div>
      </div>
    </section>
  );
}