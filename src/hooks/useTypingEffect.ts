"use client";
import { useEffect, useState } from "react";

export function useTypingEffect(text: string, speed = 30) {
  const [displayText, setDisplayText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [text, speed]);

  return { text: displayText, done };
}