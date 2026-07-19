import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Truck, AlertCircle, TrendingUp, Package } from "lucide-react";
import ShipmentTimeline from "../components/shipments/ShipmentTimeline";
import dataService from "../services/dataService";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function ShipmentMonitoring() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState(null);
  const [filterPriority, setFilterPriority] = useState(null);

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const data = await dataService.getShipments();
        setShipments(data);
      } catch (error) {
        console.error("Error fetching shipments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchShipments();
    const interval = setInterval(fetchShipments, 10000);
    return () => clearInterval(interval);
  }, []);

  let filtered = [...shipments];
  if (filterStatus) {
    filtered = filtered.filter((s) => s.status === filterStatus);
  }
  if (filterPriority) {
    filtered = filtered.filter((s) => s.priority === filterPriority);
  }

  const delayedShipments = shipments.filter((s) => s.status === "Delayed").length;
  const inTransit = shipments.filter((s) => s.status === "In Transit").length;
  const delivered = shipments.filter((s) => s.status === "Delivered").length;
  const totalImpact = shipments.reduce((sum, s) => sum + s.estimatedImpact, 0);

  if (loading) {
    return (
      <motion.div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Shipment Monitoring</h1>
          <p className="text-secondary">Loading shipment data...</p>
        </div>
        <div className="card h-32 animate-pulse bg-border" />
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Shipment Monitoring</h1>
        <p className="text-secondary">Track shipments and delivery status in real-time</p>
      </div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">In Transit</p>
              <p className="text-3xl font-bold text-primary">{inTransit}</p>
            </div>
            <Truck size={24} className="text-primary" />
          </div>
        </div>

        <div className="card border-danger/20 bg-danger/5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Delayed</p>
              <p className="text-3xl font-bold text-danger">{delayedShipments}</p>
            </div>
            <AlertCircle size={24} className="text-danger" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Delivered</p>
              <p className="text-3xl font-bold text-success">{delivered}</p>
            </div>
            <Package size={24} className="text-success" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Risk Impact</p>
              <p className="text-3xl font-bold text-warning">
                ${(totalImpact / 1000).toFixed(0)}K
              </p>
            </div>
            <TrendingUp size={24} className="text-warning" />
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants} className="flex gap-2 flex-wrap">
        <select
          value={filterStatus || ""}
          onChange={(e) => setFilterStatus(e.target.value || null)}
          className="px-3 py-2 bg-background border border-border rounded-lg text-text text-sm focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">All Status</option>
          <option value="In Transit">In Transit</option>
          <option value="Delayed">Delayed</option>
          <option value="Delivered">Delivered</option>
          <option value="On Hold">On Hold</option>
          <option value="Scheduled">Scheduled</option>
        </select>

        <select
          value={filterPriority || ""}
          onChange={(e) => setFilterPriority(e.target.value || null)}
          className="px-3 py-2 bg-background border border-border rounded-lg text-text text-sm focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">All Priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </motion.div>

      {/* Shipment Timeline */}
      <motion.div variants={itemVariants} className="card">
        <h2 className="text-lg font-semibold text-white mb-6">Active Shipments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {filtered.map((shipment) => (
    <div
      key={shipment.id}
      className="rounded-2xl border border-gray-700 bg-[#111827] p-6"
    >
      <h2 className="text-lg font-bold text-white">
        {shipment.id}
      </h2>

      <p className="text-gray-300 mt-2">
        Status: {shipment.status}
      </p>

      <p className="text-gray-300">
        Priority: {shipment.priority}
      </p>

      <p className="text-gray-300">
        Impact: ${shipment.estimatedImpact}
      </p>
    </div>
  ))}
</div>
      </motion.div>
    </motion.div>
  );
}

