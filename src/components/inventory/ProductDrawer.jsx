import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, AlertCircle, Package } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Generate historical stock data
const generateHistoricalData = (product) => {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    data.push({
      day: i,
      stock: Math.max(100, product.currentStock + Math.random() * 1000 - 500),
      demand: product.dailyDemand + Math.random() * 20 - 10,
    });
  }
  return data.reverse();
};

export default function ProductDrawer({ product, isOpen, onClose }) {
  if (!product) return null;

  const historicalData = generateHistoricalData(product);

  const getRiskColor = (level) => {
    switch (level) {
      case "Critical":
        return "text-danger";
      case "High":
        return "text-warning";
      case "Medium":
        return "text-primary";
      default:
        return "text-success";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-surface border-l border-border overflow-y-auto z-50"
          >
            {/* Header */}
            <div className="sticky top-0 bg-surface border-b border-border p-6 flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-white mb-1">{product.name}</h2>
                <p className="text-xs text-secondary">{product.sku}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-border rounded-lg transition-colors text-secondary hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Key Metrics */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
                  Inventory Status
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-background rounded-lg p-4 border border-border">
                    <p className="text-xs text-secondary mb-2">Current Stock</p>
                    <p className="text-2xl font-bold text-white">
                      {product.currentStock.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-background rounded-lg p-4 border border-border">
                    <p className="text-xs text-secondary mb-2">Incoming</p>
                    <p className="text-2xl font-bold text-primary">
                      {product.incomingStock.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-background rounded-lg p-4 border border-border">
                    <p className="text-xs text-secondary mb-2">Daily Demand</p>
                    <p className="text-2xl font-bold text-white">{product.dailyDemand}</p>
                  </div>

                  <div className="bg-background rounded-lg p-4 border border-border">
                    <p className="text-xs text-secondary mb-2">Days Remaining</p>
                    <p className={`text-2xl font-bold ${
                      product.daysRemaining < 7
                        ? "text-danger"
                        : product.daysRemaining < 14
                        ? "text-warning"
                        : "text-success"
                    }`}>
                      {product.daysRemaining}d
                    </p>
                  </div>
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
                  Risk Assessment
                </h3>

                <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                  <span className="text-secondary text-sm">Risk Level</span>
                  <span className={`badge ${
                    product.riskLevel === "Critical"
                      ? "bg-danger/10 text-danger"
                      : product.riskLevel === "High"
                      ? "bg-warning/10 text-warning"
                      : "bg-success/10 text-success"
                  }`}>
                    {product.riskLevel}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                  <span className="text-secondary text-sm">Warehouse</span>
                  <span className="text-white text-sm">{product.warehouse}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                  <span className="text-secondary text-sm">Reorder Point</span>
                  <span className="text-white text-sm">{product.reorderPoint}</span>
                </div>
              </div>

              {/* AI Recommendation */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
                  AI Recommendation
                </h3>

                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle size={16} className="text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white text-sm font-medium">Stock Level Alert</p>
                      <p className="text-secondary text-xs mt-1">
                        Current stock will be depleted in {product.daysRemaining} days at current demand rate.
                      </p>
                    </div>
                  </div>

                  <button className="w-full mt-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-colors">
                    Initiate Reorder
                  </button>
                </div>
              </div>

              {/* Historical Chart */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
                  30-Day Trend
                </h3>

                <div className="bg-background border border-border rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={historicalData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                      <XAxis
                        dataKey="day"
                        stroke="#A1A1A6"
                        style={{ fontSize: "12px" }}
                      />
                      <YAxis stroke="#A1A1A6" style={{ fontSize: "12px" }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#111111",
                          border: "1px solid #27272A",
                          borderRadius: "8px",
                        }}
                        labelStyle={{ color: "#FFFFFF" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="stock"
                        stroke="#4F46E5"
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={true}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Last Restock */}
              <div className="p-4 bg-background border border-border rounded-lg">
                <p className="text-secondary text-xs mb-1">Last Restocked</p>
                <p className="text-white text-sm">
                  {product.lastRestockDate.toLocaleDateString()}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
