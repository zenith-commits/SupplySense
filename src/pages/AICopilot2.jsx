import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Loader,
  BrainCircuit,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  Database,
  Truck,
  Package,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const SUGGESTIONS = [
  "Which products will stock out next week?",
  "Generate an executive summary",
  "Which supplier has the highest risk?",
  "Recommend inventory transfers",
  "Forecast demand for next month",
  "Why are shipments delayed today?",
];



export default function AICopilot() {
  const THINKING_STEPS = [
  {
    icon: Database,
    text: "Reading inventory database...",
  },
  {
    icon: Package,
    text: "Analyzing warehouse stock...",
  },
  {
    icon: Truck,
    text: "Checking shipment status...",
  },
  {
    icon: ShieldCheck,
    text: "Evaluating supplier reliability...",
  },
  {
    icon: BrainCircuit,
    text: "Generating AI recommendations...",
  },
];
  const [messages, setMessages] = useState([
  {
    type: "bot",
    title: "SupplySense AI",
    text:
      "Welcome back. I can analyze inventory, suppliers, warehouses, demand forecasts and shipment risks.",
  },
]);

  const [loading, setLoading] = useState(false);

  const [thinkingStep, setThinkingStep] = useState(0);

  const [input, setInput] = useState("");

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async () => {
  if (!input.trim()) return;

  const question = input;

  // Add user's message first
  setMessages((prev) => [
    ...prev,
    {
      type: "user",
      text: question,
    },
  ]);

  setInput("");
  setLoading(true);
  setThinkingStep(0);

  let current = 0;

  const interval = setInterval(() => {
    current++;

    if (current < THINKING_STEPS.length) {
      setThinkingStep(current);
    }
  }, 650);

  setTimeout(() => {

  clearInterval(interval);

  let response = "";

  if (
    question.toLowerCase().includes("stock")
  ) {

    response = `📦 EXECUTIVE SUMMARY

3 products are projected to stock out within the next 7 days.

━━━━━━━━━━━━━━━━━━━━━━

⚠ Critical Products

• Laptop Pro 15
  Stock Remaining: 182 Units
  Estimated Stockout: 5 Days

• Wireless Mouse X
  Stock Remaining: 93 Units
  Estimated Stockout: 3 Days

• Gaming Keyboard K9
  Stock Remaining: 71 Units
  Estimated Stockout: 4 Days

━━━━━━━━━━━━━━━━━━━━━━

💰 Business Impact

Revenue At Risk:
$82,400

Orders Impacted:
146

Risk Level:
HIGH

━━━━━━━━━━━━━━━━━━━━━━

🤖 AI Recommendation

• Transfer 200 units from Delhi Warehouse

• Expedite Shipment SHP-204

• Increase Safety Stock by 15%

• Raise Purchase Order immediately

━━━━━━━━━━━━━━━━━━━━━━

AI Confidence: 94%`;

  }

  else if (
    question.toLowerCase().includes("supplier")
  ) {

    response = `🏭 SUPPLIER RISK ANALYSIS

Highest Risk Suppliers

━━━━━━━━━━━━━━━━━━━━━━

Supplier Alpha

Risk Score:
82 / 100

Late Deliveries:
18%

Average Delay:
4.2 Days

━━━━━━━━━━━━━━━━━━━━━━

Supplier Gamma

Risk Score:
74 / 100

Quality Issues:
3.8%

━━━━━━━━━━━━━━━━━━━━━━

Potential Revenue Impact

$41,200

━━━━━━━━━━━━━━━━━━━━━━

AI Recommendation

✓ Shift Procurement to Supplier Beta

✓ Reduce dependency on Supplier Alpha

✓ Increase safety inventory

AI Confidence: 96%`;

  }

  else if (
    question.toLowerCase().includes("health")
  ) {

    response = `🌍 SUPPLY CHAIN HEALTH

Overall Health

94%

━━━━━━━━━━━━━━━━━━━━━━

Inventory Health

96%

Warehouse Capacity

78%

Supplier Reliability

92%

Shipment Success

97%

━━━━━━━━━━━━━━━━━━━━━━

Current Risk

LOW

━━━━━━━━━━━━━━━━━━━━━━

AI Insight

No major disruptions detected.

Current operations are stable.

AI Confidence: 97%`;

  }

  else if (
    question.toLowerCase().includes("procurement")
  ) {

    response = `🛒 PROCUREMENT RECOMMENDATIONS

Recommended Purchase Orders

━━━━━━━━━━━━━━━━━━━━━━

Laptop Pro 15

Order Quantity

500 Units

Supplier

Supplier Beta

━━━━━━━━━━━━━━━━━━━━━━

Wireless Mouse X

Order Quantity

300 Units

Supplier

Supplier Delta

━━━━━━━━━━━━━━━━━━━━━━

Expected Savings

$12,800

Expected Service Level

98%

AI Confidence: 95%`;

  }

  else {

    response = `🤖 AI Analysis Complete

Inventory Status

Healthy

Supplier Performance

92%

Warehouse Utilization

78%

Revenue Protected

$82,400

No Critical Issues Detected.

AI Confidence: 95%`;

  }

  setMessages(prev => [

    ...prev,

    {

      type:"bot",

      text:response

    }

  ]);

  setLoading(false);

},3500);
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
              <span><div className="rounded-xl bg-background border border-border p-5 max-w-lg">

  <div className="flex items-center gap-2 mb-5">

    <Loader
      size={18}
      className="animate-spin text-primary"
    />

    <span className="text-white font-semibold">

      SupplySense AI

    </span>

  </div>

  {THINKING_STEPS.map((step, index) => {

    const Icon = step.icon;

    return (

      <motion.div
        key={index}
        initial={{ opacity: .3 }}
        animate={{
          opacity:
            index <= thinkingStep
              ? 1
              : .35,
        }}
        className="flex items-center gap-3 py-2"
      >

        {index < thinkingStep ? (

          <CheckCircle2
            size={18}
            className="text-green-400"
          />

        ) : (

          <Icon
            size={18}
            className="text-primary"
          />

        )}

        <span className="text-secondary">

          {step.text}

        </span>

      </motion.div>

    );

  })}

</div>  </span>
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
