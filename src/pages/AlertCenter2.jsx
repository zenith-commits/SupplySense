import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import dataService from "../services/dataService";

export default function AlertCenter() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    dataService.getAlerts().then(setAlerts);
  }, []);

  const critical = alerts.filter((a) => a.level === "Critical").length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-4xl font-bold text-white mb-2">Alert Center</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card border-danger/20 bg-danger/5">
          <p className="text-secondary text-sm mb-2">Critical</p>
          <p className="text-3xl font-bold text-danger">{critical}</p>
        </div>
        <div className="card">
          <p className="text-secondary text-sm mb-2">Total</p>
          <p className="text-3xl font-bold text-primary">{alerts.length}</p>
        </div>
      </div>

      <div className="space-y-2">
        {alerts.slice(0, 10).map((alert) => (
          <motion.div key={alert.id} className="card p-3">
            <div className="flex items-center gap-2">
              <AlertCircle size={18} className="text-danger" />
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{alert.title}</p>
              </div>
              <span className="badge bg-danger/10 text-danger">{alert.level}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
