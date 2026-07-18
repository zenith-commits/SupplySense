import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import dataService from "../services/dataService";

export default function AlertCenter() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterLevel, setFilterLevel] = useState(null);
  const { removeNotification } = useAppContext();

  useEffect(() => {
    const fetch = async () => {
      const data = await dataService.getAlerts();
      setAlerts(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const handleDismiss = async (id) => {
    await dataService.dismissAlert(id);
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  let filtered = alerts;
  if (filterLevel) {
    filtered = filtered.filter((a) => a.level === filterLevel);
  }

  const critical = alerts.filter((a) => a.level === "Critical").length;
  const high = alerts.filter((a) => a.level === "High").length;

  if (loading) {
    return <div className="space-y-6"><h1 className="text-4xl font-bold text-white">Alert Center</h1></div>;
  }

  const getLevelColor = (level) => {
    switch (level) {
      case "Critical":
        return "bg-danger/10 border-danger/20 text-danger";
      case "High":
        return "bg-warning/10 border-warning/20 text-warning";
      case "Medium":
        return "bg-primary/10 border-primary/20 text-primary";
      default:
        return "bg-secondary/10 border-secondary/20 text-secondary";
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Alert Center</h1>
        <p className="text-secondary">Monitor and manage all supply chain alerts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card border-danger/20 bg-danger/5">
          <p className="text-secondary text-sm mb-2">Critical</p>
          <p className="text-3xl font-bold text-danger">{critical}</p>
        </div>
        <div className="card border-warning/20 bg-warning/5">
          <p className="text-secondary text-sm mb-2">High</p>
          <p className="text-3xl font-bold text-warning">{high}</p>
        </div>
        <div className="card">
          <p className="text-secondary text-sm mb-2">Total</p>
          <p className="text-3xl font-bold text-primary">{alerts.length}</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        {["Critical", "High", "Medium", "Low"].map((level) => (
          <button
            key={level}
            onClick={() => setFilterLevel(filterLevel === level ? null : level)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              filterLevel === level ? `bg-primary text-white` : `bg-border text-secondary hover:bg-border/80`
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`card border ${getLevelColor(alert.level)} p-4`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle size={18} />
                  <h3 className="font-semibold">{alert.title}</h3>
                </div>
                <p className="text-sm mb-2">{alert.businessImpact}</p>
                <p className="text-xs opacity-75">{alert.suggestedAction}</p>
              </div>
              <button
                onClick={() => handleDismiss(alert.id)}
                className="p-2 hover:bg-white/10 rounded transition-colors flex-shrink-0"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

      </div>
    </motion.div>
  );
}
