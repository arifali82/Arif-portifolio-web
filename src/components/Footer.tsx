"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setTime(new Date().toLocaleTimeString("en-US", options));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-left">
        Let&apos;s build something <span className="accent">clear.</span>
      </div>
      <div className="footer-right">
        <a href="#work">Work</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
        <a href="mailto:arifali87903@gmail.com">Email</a>
        <span
          style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "0.7rem",
            color: "var(--text-muted)",
          }}
        >
          {time && `Local time: ${time}`}
        </span>
      </div>
    </footer>
  );
}