import React from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function ExecutiveReports() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Executive Reports</h1>
        <p className="text-secondary">Generate comprehensive supply chain reports</p>
      </div>

      <div className="card text-center py-12">
        <FileText size={48} className="mx-auto mb-4 text-secondary" />
        <h2 className="text-xl font-semibold text-white mb-2">Reports Module</h2>
        <p className="text-secondary">Coming soon...</p>
      </div>
    </motion.div>
  );
}
