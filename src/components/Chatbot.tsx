"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  text: string;
  sender: "user" | "bot";
}

const botReplies: Record<string, string> = {
  skills:
    "Arif knows Python, Pandas, NumPy, Matplotlib, scikit-learn, SQL, C++, Java, HTML/CSS, and Git.",
  education:
    "He is pursuing BCA at J.S. University (2024-2027) and is currently in his 5th semester. He scored 73.6% in Intermediate and 76.8% in Secondary.",
  projects:
    "His main projects include Sales Data Analysis (EDA), Student Performance Predictor, and Database Design coursework.",
  cert:
    'He holds the "Ultimate Job Ready Data Science Course" certification from CodeWithHarry, completed on 22 June 2026.',
  contact: "You can email him at arifali87903@gmail.com or call +91 82736 19031.",
  default:
    "I can tell you about Arif's skills, education, projects, certification, or contact info. Try asking about one of those!",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi! I'm Arif's AI assistant. Ask me about his skills, education, or projects!",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { text, sender: "user" }]);
    setInput("");

    setTimeout(() => {
      let reply = botReplies.default;
      const lower = text.toLowerCase();
      if (lower.includes("skill")) reply = botReplies.skills;
      else if (lower.includes("educat") || lower.includes("bca") || lower.includes("study"))
        reply = botReplies.education;
      else if (lower.includes("project") || lower.includes("work"))
        reply = botReplies.projects;
      else if (lower.includes("cert") || lower.includes("course"))
        reply = botReplies.cert;
      else if (lower.includes("contact") || lower.includes("email") || lower.includes("phone"))
        reply = botReplies.contact;

      setMessages((prev) => [...prev, { text: reply, sender: "bot" }]);
    }, 600);
  };

  return (
    <>
      <button
        className="chatbot-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Open chat"
      >
        <i className="fas fa-comment-dots"></i>
      </button>

      <div className={`chatbot-window ${open ? "open" : ""}`}>
        <div className="chat-header">
          <span>
            <i className="fas fa-robot" style={{ color: "var(--accent)" }}></i> Ask me
            anything
          </span>
          <button onClick={() => setOpen(false)} aria-label="Close chat">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="chat-body" ref={bodyRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`chat-msg ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="chat-input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Type a message..."
            autoComplete="off"
          />
          <button onClick={handleSend} aria-label="Send">
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </>
  );
}