import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, TrendingUp } from "lucide-react";

export default function ExecutiveReports() {
  const [reports] = useState([
    { id: 1, title: "Weekly Health Summary", date: "Today", status: "Ready" },
    { id: 2, title: "Supplier Performance Report", date: "Yesterday", status: "Ready" },
    { id: 3, title: "Inventory Optimization", date: "2 days ago", status: "Ready" },
    { id: 4, title: "Risk Assessment", date: "This Week", status: "Ready" },
  ]);

  const handleGenerateReport = (type) => {
    alert(`Generating ${type} report...`);
  };

  const handleExport = (reportId) => {
    alert("Exporting PDF...");
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-4xl font-bold text-white mb-2">Executive Reports</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {["Weekly Summary", "Monthly Analysis", "Risk Report", "Forecast"].map((type) => (
          <motion.button
            key={type}
            onClick={() => handleGenerateReport(type)}
            className="card hover:border-primary/50 transition-all text-left"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-white font-semibold">{type}</h3>
                <p className="text-secondary text-xs mt-1">Generate on-demand report</p>
              </div>
              <TrendingUp size={20} className="text-primary" />
            </div>
          </motion.button>
        ))}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Reports</h2>
        <div className="space-y-2">
          {reports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-3 bg-background rounded-lg">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-primary" />
                <div>
                  <p className="text-white text-sm font-medium">{report.title}</p>
                  <p className="text-secondary text-xs">{report.date}</p>
                </div>
              </div>
              <button
                onClick={() => handleExport(report.id)}
                className="p-2 hover:bg-border rounded transition-colors"
              >
                <Download size={18} className="text-primary" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
