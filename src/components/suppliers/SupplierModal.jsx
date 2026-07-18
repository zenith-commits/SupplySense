import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BarChart3, TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";

// Generate sample performance data
const generatePerformanceData = () => [
  { month: "Jan", onTime: 92, late: 8, quality: 96 },
  { month: "Feb", onTime: 88, late: 12, quality: 94 },
  { month: "Mar", onTime: 95, late: 5, quality: 98 },
  { month: "Apr", onTime: 90, late: 10, quality: 95 },
  { month: "May", onTime: 93, late: 7, quality: 97 },
  { month: "Jun", onTime: 89, late: 11, quality: 92 },
];

export default function SupplierModal({ supplier, isOpen, onClose }) {
  if (!supplier) return null;

  const performanceData = generatePerformanceData();

  const getRiskLevel = (score) => {
    if (score >= 70) return { label: "High Risk", color: "text-danger" };
    if (score >= 50) return { label: "Medium Risk", color: "text-warning" };
    return { label: "Low Risk", color: "text-success" };
  };

  const riskLevel = getRiskLevel(supplier.riskScore);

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
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-surface border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-surface border-b border-border p-6 flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{supplier.name}</h2>
                  <p className="text-secondary text-sm">{supplier.id}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-border rounded-lg transition-colors text-secondary hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Risk Assessment */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-background border border-border rounded-lg p-4">
                    <p className="text-secondary text-xs mb-2">Risk Score</p>
                    <p className={`text-3xl font-bold ${riskLevel.color}`}>
                      {supplier.riskScore}%
                    </p>
                    <p className={`text-xs ${riskLevel.color} mt-2`}>{riskLevel.label}</p>
                  </div>

                  <div className="bg-background border border-border rounded-lg p-4">
                    <p className="text-secondary text-xs mb-2">Total Orders</p>
                    <p className="text-3xl font-bold text-white">{supplier.totalOrders}</p>
                  </div>

                  <div className="bg-background border border-border rounded-lg p-4">
                    <p className="text-secondary text-xs mb-2">Partnership Age</p>
                    <p className="text-3xl font-bold text-primary">3.2y</p>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="space-y-3">
                  <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
                    Performance Metrics
                  </h3>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-background border border-border rounded">
                      <span className="text-secondary text-sm">On-Time Delivery Rate</span>
                      <span className="text-white font-bold">{supplier.onTimeDeliveryRate}%</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background border border-border rounded">
                      <span className="text-secondary text-sm">Lead Time</span>
                      <span className="text-white font-bold">{supplier.leadTimeDays} days</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background border border-border rounded">
                      <span className="text-secondary text-sm">Fulfillment Rate</span>
                      <span className="text-white font-bold">{supplier.fulfillmentRate}%</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background border border-border rounded">
                      <span className="text-secondary text-sm">Quality Score</span>
                      <span className="text-white font-bold">{supplier.qualityScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Performance Chart */}
                <div className="space-y-3">
                  <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
                    6-Month Trend
                  </h3>

                  <div className="bg-background border border-border rounded-lg p-4">
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                        <XAxis dataKey="month" stroke="#A1A1A6" style={{ fontSize: "12px" }} />
                        <YAxis stroke="#A1A1A6" style={{ fontSize: "12px" }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#111111",
                            border: "1px solid #27272A",
                            borderRadius: "8px",
                          }}
                          labelStyle={{ color: "#FFFFFF" }}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="onTime"
                          stroke="#4F46E5"
                          strokeWidth={2}
                          dot={false}
                        />
                        <Line
                          type="monotone"
                          dataKey="quality"
                          stroke="#22C55E"
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="space-y-3">
                  <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
                    AI Recommendation
                  </h3>

                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
                    <div className="flex items-start gap-2">
                      {supplier.riskScore < 50 ? (
                        <CheckCircle size={16} className="text-success flex-shrink-0 mt-1" />
                      ) : (
                        <AlertCircle size={16} className="text-warning flex-shrink-0 mt-1" />
                      )}
                      <div>
                        <p className="text-white text-sm font-medium mb-1">
                          {supplier.riskScore < 50 ? "Reliable Supplier" : "Monitor Closely"}
                        </p>
                        <p className="text-secondary text-xs">
                          {supplier.riskScore < 50
                            ? `${supplier.name} has maintained consistent performance. Continue current partnership strategy.`
                            : `Consider diversifying orders or establishing performance improvement plan with ${supplier.name}.`}
                        </p>
                      </div>
                    </div>

                    <button className="w-full mt-3 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-colors">
                      {supplier.riskScore < 50 ? "Renew Contract" : "Schedule Review"}
                    </button>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3">
                  <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
                    Contact Information
                  </h3>

                  <div className="bg-background border border-border rounded-lg p-4 space-y-2">
                    <p className="text-secondary text-xs">Email</p>
                    <p className="text-white text-sm">procurement@{supplier.name.toLowerCase().replace(/\s+/g, "")}.com</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
