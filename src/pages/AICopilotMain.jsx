import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader } from "lucide-react";

export default function AICopilot() {
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hi! I'm your AI Copilot. Ask about your supply chain." },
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
        { type: "bot", text: "Based on analysis: 3 critical items, 92% supplier performance, 78% warehouse utilization. Recommend immediate reorder for Laptop Pro 15." },
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 flex flex-col">
      <h1 className="text-4xl font-bold text-white">AI Copilot</h1>
      <div className="card flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4 p-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-md p-3 rounded-lg ${msg.type === "user" ? "bg-primary text-white" : "bg-background border border-border text-secondary"}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && <div className="flex items-center gap-2 text-secondary"><Loader size={16} className="animate-spin" /> Thinking...</div>}
        </div>
        <div className="p-4 border-t border-border flex gap-2">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === "Enter" && handleSend()} placeholder="Ask..." className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:border-primary" />
          <button onClick={handleSend} className="p-2 bg-primary rounded-lg text-white"><Send size={18} /></button>
        </div>
      </div>
    </motion.div>
  );
}
