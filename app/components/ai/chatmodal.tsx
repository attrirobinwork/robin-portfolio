"use client";

import { Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatModal({ isOpen, onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([
    {
      role: "assistant",
      content:
        "👋 Hi! Ask me anything about my experience, projects, skills, or design process.",
    },
  ]);


  const getResponse = (question: string) => {
    const q = question.toLowerCase();

    if (q.includes("experience")) {
      return "I have 9+ years of experience in UI/UX Design and Frontend Development.";
    }

    if (q.includes("react")) {
      return "Yes, I work with React, Next.js, JavaScript, Redux and Tailwind CSS.";
    }

    if (q.includes("erp")) {
      return "I have worked on ERP platforms including inventory, procurement, finance and analytics modules.";
    }

    return "That's a great question. I'll be able to answer it once the AI backend is connected.";
  };

  const handleSend = async () => {
    if (!message.trim()) return;
    const userMessage = message;
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message,
      },
    ]);

    setMessage("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });
      if (!response.ok) throw new Error(`Chat failed: ${response.status}`);
      const data = await response.json();
      setLoading(false);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (error) {
      setLoading(false);
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I can't answer right now. Please email me at attrirobinwork@gmail.com.",
        },
      ]);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  if (!isOpen) return null;

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/60
        z-50
      "
    >
      <div
        className="
          absolute
          right-6
          bottom-24
          w-[min(400px,calc(100vw-3rem))]
          h-[min(600px,calc(100dvh-8rem))]
          bg-[#111111]
          border
          border-white/10
          rounded-3xl
        "
      >
        {/* Header */}

        <div
          className="
            flex
            items-center
            justify-between
            p-5
            border-b
            border-white/10
          "
        >
          <div>
            <h3 className="text-white font-semibold">Ask Me Anything</h3>

            <p className="text-sm text-gray-500">Learn about my work</p>
          </div>

          <button onClick={onClose} aria-label="Close chat">
            <X className="text-white" />
          </button>
        </div>

        {/* Content */}

        <div className="flex flex-col h-[calc(100%-80px)]">
          {/* Messages */}

          <div data-lenis-prevent className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`
          max-w-[85%]
          rounded-2xl
          p-4
          ${
            msg.role === "user"
              ? "bg-[#d63f06] text-white"
              : "bg-white/5 border border-white/10 text-gray-300"
          }
        `}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div
                  className="
          bg-white/5
          border
          border-white/10
          rounded-2xl
          px-4
          py-3
          text-gray-400
        "
                >
                  Thinking...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input Area */}

          <div
            className="
      p-4
      border-t
      border-white/10
    "
          >
            <div
              className="
        flex
        items-center
        gap-3
        bg-white/5
        border
        border-white/10
        rounded-2xl
        px-4
      "
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
                placeholder="Ask me anything..."
                className="
          flex-1
          bg-transparent
          py-4
          outline-none
          text-white
          placeholder:text-gray-500
        "
              />

              <button
                aria-label="Send"
                onClick={handleSend}
                className="
          text-[#ff8a4d]
          hover:text-white
        "
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
