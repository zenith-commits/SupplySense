import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import dataService from "../services/dataService";

export default function DemandForecast() {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const data = await dataService.getDemandForecast();
      setForecast(data);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) {
    return <div className="space-y-6"><h1 className="text-4xl font-bold text-white">Demand Forecast</h1></div>;
  }

  const avgPredicted = Math.round(forecast.reduce((s, d) => s + d.predicted, 0) / forecast.length);
  const maxConfidence = Math.max(...forecast.map((d) => d.confidence));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Demand Forecast</h1>
        <p className="text-secondary">Predict demand patterns and forecast trends</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <p className="text-secondary text-sm mb-2">Avg Daily Demand (30d)</p>
          <p className="text-3xl font-bold text-primary">{avgPredicted}</p>
        </div>
        <div className="card">
          <p className="text-secondary text-sm mb-2">Avg Confidence</p>
          <p className="text-3xl font-bold text-success">{maxConfidence}%</p>
        </div>
        <div className="card">
          <p className="text-secondary text-sm mb-2">Spike Detection</p>
          <p className="text-3xl font-bold text-warning">3 alerts</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-white mb-6">30-Day Forecast</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={forecast}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
            <XAxis dataKey="date" stroke="#A1A1A6" style={{ fontSize: "12px" }} />
            <YAxis stroke="#A1A1A6" style={{ fontSize: "12px" }} />
            <Tooltip contentStyle={{ backgroundColor: "#111111", border: "1px solid #27272A" }} />
            <Legend />
            <Line type="monotone" dataKey="predicted" stroke="#4F46E5" strokeWidth={2} name="Predicted" dot={false} />
            {forecast.some((d) => d.actual) && (
              <Line type="monotone" dataKey="actual" stroke="#22C55E" strokeWidth={2} name="Actual" dot={false} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

