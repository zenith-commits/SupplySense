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
    transition: {
      duration: 0.3,
    },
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

        console.log(data[0]);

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

  const highRiskSuppliers = suppliers.filter(
    (s) => s.riskScore >= 70
  ).length;

  const mediumRiskSuppliers = suppliers.filter(
    (s) => s.riskScore >= 50 && s.riskScore < 70
  ).length;

  const averageOnTimeRate =
    suppliers.length > 0
      ? Math.round(
          suppliers.reduce(
            (sum, s) => sum + s.onTimeDeliveryRate,
            0
          ) / suppliers.length
        )
      : 0;

  if (loading) {
    return (
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Supplier Intelligence
          </h1>

          <p className="text-secondary">
            Loading supplier data...
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="card h-32 animate-pulse bg-border"
            />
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
        <h1 className="text-4xl font-bold text-white mb-2">
          Supplier Intelligence
        </h1>

        <p className="text-secondary">
          Supplier performance analytics and risk assessment
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-8">
  {suppliers.map((supplier) => (
    <div
      key={supplier.id}
      style={{
        background: "#1f2937",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #555",
      }}
    >
      <h2>{supplier.name}</h2>
      <p>Risk Score: {supplier.riskScore}</p>
      <p>On-Time Delivery: {supplier.onTimeDeliveryRate}%</p>
    </div>
  ))}
</div>

<SupplierModal
  supplier={selectedSupplier}
  isOpen={modalOpen}
  onClose={() => setModalOpen(false)}
/>

      <SupplierModal
        supplier={selectedSupplier}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </motion.div>
  );
} 