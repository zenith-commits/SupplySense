import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3, AlertCircle, TrendingUp } from "lucide-react";
import SupplierCard from "../components/suppliers/SupplierCard";
import SupplierModal from "../components/suppliers/SupplierModal";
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

export default function SupplierIntelligence() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const data = await dataService.getSuppliers();
        setSuppliers(data);
      } catch (error) {
        console.error("Error fetching suppliers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSuppliers();
  }, []);

  const handleSelectSupplier = (supplier) => {
    setSelectedSupplier(supplier);
    setModalOpen(true);
  };

  const highRiskSuppliers = suppliers.filter((s) => s.riskScore >= 70).length;
  const mediumRiskSuppliers = suppliers.filter((s) => s.riskScore >= 50 && s.riskScore < 70).length;
  const averageOnTimeRate = Math.round(
    suppliers.reduce((sum, s) => sum + s.onTimeDeliveryRate, 0) / suppliers.length || 0
  );

  if (loading) {
    return (
      <motion.div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Supplier Intelligence</h1>
          <p className="text-secondary">Loading supplier data...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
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
        <h1 className="text-4xl font-bold text-white mb-2">Supplier Intelligence</h1>
        <p className="text-secondary">Supplier performance analytics and risk assessment</p>
      </div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Active Suppliers</p>
              <p className="text-3xl font-bold text-white">{suppliers.length}</p>
            </div>
            <BarChart3 size={24} className="text-primary" />
          </div>
        </div>

        <div className="card border-danger/20 bg-danger/5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">High Risk</p>
              <p className="text-3xl font-bold text-danger">{highRiskSuppliers}</p>
            </div>
            <AlertCircle size={24} className="text-danger" />
          </div>
        </div>

        <div className="card border-warning/20 bg-warning/5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Medium Risk</p>
              <p className="text-3xl font-bold text-warning">{mediumRiskSuppliers}</p>
            </div>
            <AlertCircle size={24} className="text-warning" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Avg On-Time Rate</p>
              <p className="text-3xl font-bold text-success">{averageOnTimeRate}%</p>
            </div>
            <TrendingUp size={24} className="text-success" />
          </div>
        </div>
      </motion.div>

      {/* Supplier Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suppliers.map((supplier) => (
          <SupplierCard
            key={supplier.id}
            supplier={supplier}
            onSelect={handleSelectSupplier}
          />
        ))}
      </motion.div>

      {/* Supplier Modal */}
      <SupplierModal
        supplier={selectedSupplier}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </motion.div>
  );
}

