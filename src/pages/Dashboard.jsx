import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, Package, Truck, Zap, BarChart3 } from "lucide-react";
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

const AnimatedCounter = ({ value, suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let currentValue = 0;
    const increment = Math.ceil(value / 30);
    const interval = setInterval(() => {
      currentValue += increment;
      if (currentValue >= value) {
        setDisplayValue(value);
        clearInterval(interval);
      } else {
        setDisplayValue(currentValue);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [value]);

  return <span>{displayValue}{suffix}</span>;
};

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const data = await dataService.getDashboardMetrics();
        setMetrics(data);
      } catch (error) {
        console.error("Error fetching metrics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 10000); // Refresh every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const kpiCards = [
    {
      label: "Total Products",
      value: metrics?.totalProducts,
      icon: Package,
      trend: "+12%",
      color: "primary",
    },
    {
      label: "Products at Risk",
      value: metrics?.productsAtRisk,
      icon: AlertCircle,
      trend: "+5%",
      color: "danger",
    },
    {
      label: "Delayed Shipments",
      value: metrics?.delayedShipments,
      icon: Truck,
      trend: "-3%",
      color: "warning",
    },
    {
      label: "Revenue Protected",
      value: metrics?.potentialRevenueImpact,
      icon: TrendingUp,
      trend: "+8%",
      color: "success",
      format: "currency",
    },
  ];

  const formatValue = (value, format) => {
    if (value === null || value === undefined) return "—";
    if (format === "currency") return `$${(value / 1000).toFixed(0)}K`;
    if (format === "percentage") return `${value}%`;
    return value;
  };

  if (loading) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-secondary">Supply chain overview and key metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card h-32 animate-pulse bg-border" />
          ))}
        </div>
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
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-secondary">Supply chain overview and key metrics • Last updated {new Date().toLocaleTimeString()}</p>
      </div>

      {/* KPI Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {kpiCards.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, y: -5 }}
              className="card group cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-secondary text-sm mb-2">{kpi.label}</p>
                  <p className="text-3xl font-bold text-white">
                    {formatValue(kpi.value, kpi.format)}
                  </p>
                  <p className={`text-success text-xs mt-2`}>{kpi.trend}</p>
                </div>
                <div className={`p-3 bg-${kpi.color}/10 rounded-lg group-hover:bg-${kpi.color}/20 transition-colors`}>
                  <Icon size={24} className={`text-${kpi.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Secondary Metrics */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-secondary text-sm">Warehouse Utilization</span>
            <BarChart3 size={20} className="text-primary" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold">
                {metrics?.warehouseUtilization}%
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metrics?.warehouseUtilization}%` }}
                transition={{ duration: 1 }}
                className="bg-primary h-full rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-secondary text-sm">Inventory Health</span>
            <Zap size={20} className="text-success" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold">
                {metrics?.inventoryHealth}%
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metrics?.inventoryHealth}%` }}
                transition={{ duration: 1 }}
                className="bg-success h-full rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-secondary text-sm">Service Level</span>
            <TrendingUp size={20} className="text-warning" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold">
                {metrics?.serviceLevel?.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metrics?.serviceLevel}%` }}
                transition={{ duration: 1 }}
                className="bg-warning h-full rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Alert Banner */}
      <motion.div
        variants={itemVariants}
        className="card border border-danger/20 bg-danger/5"
      >
        <div className="flex items-start gap-4">
          <AlertCircle size={24} className="text-danger flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-1">Active Issues Detected</h3>
            <p className="text-secondary text-sm">
              {metrics?.delayedShipments} shipments delayed • {metrics?.productsAtRisk} products at risk
            </p>
          </div>
          <button className="text-primary hover:underline text-sm font-medium whitespace-nowrap">
            View Alerts →
          </button>
        </div>
      </motion.div>

      {/* Empty State */}
      <motion.div
        variants={itemVariants}
        className="card text-center py-12 border border-border/50"
      >
        <BarChart3 size={48} className="mx-auto mb-4 text-secondary" />
        <h2 className="text-xl font-semibold text-white mb-2">Charts & Visualizations</h2>
        <p className="text-secondary">More analytics coming in upcoming sections</p>
      </motion.div>
    </motion.div>
  );
}
