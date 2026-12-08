"use client";
import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth <= 768) return;
    let mouseX = 0,
      mouseY = 0,
      glowX = 0,
      glowY = 0;

    const handleMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${glowX - 250}px, ${glowY - 250}px)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouse);
    const id = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      cancelAnimationFrame(id);
    };
  }, []);

  return <div className="cursor-glow" ref={glowRef} />;
}