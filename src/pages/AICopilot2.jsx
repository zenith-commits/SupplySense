import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Loader } from "lucide-react";

const SUGGESTIONS = [
  "Which products will stock out next week?",
  "Which suppliers are most likely to miss deliveries?",
  "What's my supply chain health status?",
  "Generate procurement recommendations",
];

export default function AICopilot() {
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hello! I'm your Supply Chain AI Copilot. Ask me anything about your supply chain." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { type: "user", text: input }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "Based on current data:\n\n• 3 products at critical stock levels\n• Supplier performance: 92% on-time\n• Warehouse utilization: 78%\n\nRecommendation: Initiate reorder for Laptop Pro 15.",
        },
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 flex flex-col h-full">
      <h1 className="text-4xl font-bold text-white">AI Copilot</h1>

      <div className="flex-1 card flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 p-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-md p-3 rounded-lg ${
                  msg.type === "user"
                    ? "bg-primary text-white"
                    : "bg-background border border-border text-secondary"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-secondary">
              <Loader size={16} className="animate-spin" />
              <span>Thinking...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2 mb-3">
            {SUGGESTIONS.map((sug, i) => (
              <button
                key={i}
                onClick={() => {
                  setInput(sug);
                }}
                className="text-xs px-2 py-1 bg-background hover:bg-border rounded transition-colors text-secondary hover:text-white"
              >
                {sug.substring(0, 20)}...
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about your supply chain..."
              className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:border-primary"
            />
            <button
              onClick={handleSend}
              disabled={loading}
              className="p-2 bg-primary hover:bg-primary/90 rounded-lg text-white disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
