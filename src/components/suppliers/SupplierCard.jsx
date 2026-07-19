import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Clock3,
  Package,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const getRisk = (score) => {
  if (score >= 70)
    return {
      label: "High",
      color: "text-red-400",
      bg: "bg-red-500/15",
      bar: "bg-red-500",
    };

  if (score >= 50)
    return {
      label: "Medium",
      color: "text-yellow-400",
      bg: "bg-yellow-500/15",
      bar: "bg-yellow-500",
    };

  return {
    label: "Low",
    color: "text-green-400",
    bg: "bg-green-500/15",
    bar: "bg-green-500",
  };
};

export default function SupplierCard({ supplier, onSelect }) {
  const risk = getRisk(supplier.riskScore);

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{ duration: .2 }}
      onClick={() => onSelect(supplier)}
      className="cursor-pointer rounded-2xl border border-gray-800 bg-[#111827] p-6 hover:border-indigo-500 transition-all"
    >
      <div className="flex justify-between items-start mb-5">

        <div>

          <h2 className="text-lg font-bold text-white">

            {supplier.name}

          </h2>

          <p className="text-xs text-gray-400 mt-1">

            {supplier.id}

          </p>

        </div>

        <div
          className={`px-3 py-1 rounded-full text-xs font-semibold ${risk.bg} ${risk.color}`}
        >
          {risk.label}
        </div>

      </div>

      <div className="mb-5">

        <div className="flex justify-between mb-2">

          <span className="text-gray-400 text-sm">

            Risk Score

          </span>

          <span className={risk.color}>

            {supplier.riskScore}%

          </span>

        </div>

        <div className="w-full h-2 rounded-full bg-gray-700">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${supplier.riskScore}%`,
            }}
            className={`h-full rounded-full ${risk.bar}`}
          />

        </div>

      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">

        <div className="rounded-xl bg-[#1F2937] p-3">

          <Clock3
            size={16}
            className="text-indigo-400 mb-2"
          />

          <p className="text-xs text-gray-400">

            Lead Time

          </p>

          <p className="text-white font-semibold">

            {supplier.leadTimeDays} Days

          </p>

        </div>

        <div className="rounded-xl bg-[#1F2937] p-3">

          <ShieldCheck
            size={16}
            className="text-green-400 mb-2"
          />

          <p className="text-xs text-gray-400">

            Quality

          </p>

          <p className="text-white font-semibold">

            {supplier.qualityScore}%

          </p>

        </div>

        <div className="rounded-xl bg-[#1F2937] p-3">

          <Package
            size={16}
            className="text-blue-400 mb-2"
          />

          <p className="text-xs text-gray-400">

            Orders

          </p>

          <p className="text-white font-semibold">

            {supplier.totalOrders}

          </p>

        </div>

        <div className="rounded-xl bg-[#1F2937] p-3">

          <AlertTriangle
            size={16}
            className="text-orange-400 mb-2"
          />

          <p className="text-xs text-gray-400">

            On-Time

          </p>

          <p className="text-white font-semibold">

            {supplier.onTimeDeliveryRate}%

          </p>

        </div>

      </div>

      <button className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 py-3 text-white font-semibold flex justify-center items-center gap-2 transition">

        View Supplier

        <ArrowRight size={18} />

      </button>

    </motion.div>
  );
}