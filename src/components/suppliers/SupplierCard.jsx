import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertCircle, CheckCircle } from "lucide-react";

const getRiskColor = (score) => {
  if (score >= 70) return { bg: "bg-danger/10", text: "text-danger", label: "High Risk" };
  if (score >= 50) return { bg: "bg-warning/10", text: "text-warning", label: "Medium Risk" };
  return { bg: "bg-success/10", text: "text-success", label: "Low Risk" };
};

export default function SupplierCard({ supplier, onSelect }) {
  const riskColor = getRiskColor(supplier.riskScore);

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={() => onSelect(supplier)}
      className="card cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-white font-semibold mb-1">{supplier.name}</h3>
          <p className="text-secondary text-xs">{supplier.id}</p>
        </div>
        <div className={`p-2 rounded-lg ${riskColor.bg}`}>
          <AlertCircle size={18} className={riskColor.text} />
        </div>
      </div>

      {/* Risk Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-secondary text-xs">Risk Score</span>
          <span className={`text-sm font-bold ${riskColor.text}`}>{supplier.riskScore}%</span>
        </div>
        <div className="w-full bg-border rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${supplier.riskScore}%` }}
            transition={{ duration: 0.5 }}
            className={`h-full rounded-full ${
              supplier.riskScore >= 70
                ? "bg-danger"
                : supplier.riskScore >= 50
                ? "bg-warning"
                : "bg-success"
            }`}
          />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-background rounded p-2">
          <p className="text-secondary text-xs mb-1">On-Time Delivery</p>
          <p className="text-white text-sm font-semibold">{supplier.onTimeDeliveryRate}%</p>
        </div>

        <div className="bg-background rounded p-2">
          <p className="text-secondary text-xs mb-1">Lead Time</p>
          <p className="text-white text-sm font-semibold">{supplier.leadTimeDays}d</p>
        </div>

        <div className="bg-background rounded p-2">
          <p className="text-secondary text-xs mb-1">Fulfillment</p>
          <p className="text-white text-sm font-semibold">{supplier.fulfillmentRate}%</p>
        </div>

        <div className="bg-background rounded p-2">
          <p className="text-secondary text-xs mb-1">Quality</p>
          <p className="text-white text-sm font-semibold">{supplier.qualityScore}%</p>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-border flex items-center justify-between">
        <span className="text-secondary text-xs">{supplier.totalOrders} orders</span>
        <span className="text-primary text-xs font-medium group-hover:translate-x-1 transition-transform">
          View Details →
        </span>
      </div>
    </motion.div>
  );
}
