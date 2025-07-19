"use client";

import React, { useState } from "react";

const PREDEFINED_QA = [
  {
    question: "What is VisionTech?",
    answer: "VisionTech is an AI-powered education & career platform for next-gen learners.",
  },
  {
    question: "How can I apply for internships?",
    answer: "Go to the Internship tab, browse available roles, and click 'Apply Now'.",
  },
  {
    question: "Do you offer placement assistance?",
    answer: "✅ Yes! We provide resume support, mock interviews, and job matching.",
  },
  {
    question: "What are the learning paths offered?",
    answer: "We offer Web Dev, AI/ML, Data Science, and Cloud Computing paths, medical coding.",
  },
  {
    question: "How to talk to a mentor?",
    answer: "Click the 'Talk to Mentor' button in your dashboard to schedule a session.",
  },
  {
    question: "Can I access the platform on mobile?",
    answer: "📱 Yes! Our platform is fully mobile responsive and works on all browsers.",
  },
  {
    question: "What is the cost to join?",
    answer: "We offer the best prices and premium content.",
  },
  {
    question: "Is certification provided?",
    answer: "🎓 Yes! We provide verified certificates on course completion.",
  },
  {
    question: "Where are you based?",
    answer: "We're based in India, serving learners across the globe 🌍.",
  },
  {
    question: "How to report a bug or issue?",
    answer: "Please use the 'Report Issue' button or email support@visiontech.world.",
  },
];

export default function ChatOptions({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<string[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  // ✅ Replace previous message with new one
  const handleClick = (q: string, a: string) => {
    setIsThinking(true);
    setMessages([`🧑‍💻: ${q}`]);
    
    // Simulate thinking time
    setTimeout(() => {
      setIsThinking(false);
      setMessages([`🧑‍💻: ${q}`, `🤖: ${a}`]);
    }, 1500);
  };

  return (
    <div className="relative p-4 bg-black border text-white rounded-xl shadow-lg flex flex-col z-50">
      {/* ❌ Close button */}
      <button
        onClick={onClose}
        className="absolute top-2 right-4 text-white text-xl font-bold hover:text-red-500"
      >
        ×
      </button>

      {/* 💬 Chat messages */}
      <div className="flex-1 overflow-y-auto text-sm space-y-2 pr-1">
        {messages.length === 0 && (
          <p className="text-gray-400 text-xs">
            Click a question and get the answer?⬇️
          </p>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={
              msg.startsWith("🧑‍💻") ? "text-blue-300" : "text-green-300"
            }
          >
            {msg}
          </div>
        ))}
        
        {/* 🤔 Thinking animation */}
        {isThinking && (
          <div className="flex items-center space-x-2 text-yellow-300">
            <div className="flex space-x-1">
              <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
            <span className="text-xs">Thinking...</span>
          </div>
        )}
      </div>

      {/* 🧠 Predefined buttons */}
      <div className="grid grid-cols-2 gap-2 mt-3">
        {PREDEFINED_QA.map(({ question, answer }, i) => (
          <button
            key={i}
            onClick={() => handleClick(question, answer)}
            className="bg-white text-black px-2 py-1 text-xs rounded hover:bg-gray-200 transition"
          >
            {question}
          </button>
        ))}
      </div>

      {/* 📞 Footer */}
      <div className="mt-3 text-xs text-center text-yellow-300 font-medium">
        📞 For more help, call us at <b>+91 98765 43210</b>
      </div>
    </div>
  );
}
