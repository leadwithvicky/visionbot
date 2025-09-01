"use client";

import React, { useState, useRef, useEffect } from "react";
import { sendMessageToBot } from "../../utils/api";

// Commented out hardcoded FAQs - now using AI search
/*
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
    answer: "We offer Web Dev (MERN), AI/ML, Data Science, and Cloud Computing paths, medical coding.",
  },
  {
    question: "Will I get help during the course?",
    answer: " Yes, mentors and support are available to guide you throughout.",
  },
  {
    question: "Can I access the platform on mobile?",
    answer: "📱 Yes! Our platform is fully mobile responsive and works on all browsers.",
  },
  {
    question: "What is the cost to join?",
    answer: "We offer the best prices and premium content.CONTACT US FOR MORE DETAILS",
  },
  {
    question: "Is certification provided?",
    answer: "🎓 Yes! We provide verified certificates on course completion.",
  },
  {
    question: "What do I need to start a course?",
    answer: " Just a phone, tablet, or computer with internet access",
  },
  {
    question: "How to report a  issue?",
    answer: "contact us on email support@visiontech.world or call us at +91 7207376333.",
  },
];
*/

export default function ChatOptions({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isFirstMessage, setIsFirstMessage] = useState(true);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setIsThinking(true);
    setMessages((msgs) => [...msgs, `🧑‍💻: ${userMessage}`]);

    try {
      const reply = await sendMessageToBot(userMessage, isFirstMessage);
      setMessages((msgs) => [...msgs, `🤖: ${reply}`]);
      setIsFirstMessage(false); // After first message, set to false
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((msgs) => [...msgs, `🤖: Sorry, I encountered an error. Please try again.`]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="relative p-4 bg-black border text-white rounded-xl shadow-lg flex flex-col z-50 w-[420px] min-w-[320px] max-w-full sm:w-full sm:max-w-sm sm:min-w-0">
      {/* ❌ Close button */} 
      <button
        onClick={onClose}
        className="absolute top-2 right-4 text-white text-xl font-bold hover:text-red-500"
      >
        ×
      </button>

      {/* 💬 Chat messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto scrollbar-hide text-sm space-y-2 pr-1 max-h-64">
        {messages.length === 0 && (
          <p className="text-gray-400 text-xs">
            Ask me anything! 🤖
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

      {/* 🔍 Search input */}
      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything..."
          className="flex-1 px-3 py-2 text-sm bg-gray-800 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500"
          disabled={isThinking}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isThinking}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition"
        >
          Send
        </button>
      </div>

      {/* 📞 Footer */}
      <div className="mt-3 text-xs text-center text-yellow-300 font-medium">
        📞 For more help, call us at <b>+91 7207376333</b>
      </div>
    </div>
  );
}
