import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, AlertCircle, TrendingDown } from "lucide-react";
import InventoryTable from "../components/inventory/InventoryTable";
import ProductDrawer from "../components/inventory/ProductDrawer";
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

export default function InventoryIntelligence() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const data = await dataService.getInventory();
        setInventory(data);
      } catch (error) {
        console.error("Error fetching inventory:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
    const interval = setInterval(fetchInventory, 15000); // Refresh every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  const criticalItems = inventory.filter((i) => i.riskLevel === "Critical").length;
  const highRiskItems = inventory.filter((i) => i.riskLevel === "High").length;
  const lowStockItems = inventory.filter((i) => i.daysRemaining < 7).length;

  if (loading) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Inventory Intelligence</h1>
          <p className="text-secondary">Loading inventory data...</p>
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
        <h1 className="text-4xl font-bold text-white mb-2">Inventory Intelligence</h1>
        <p className="text-secondary">Manage products, stock levels, and inventory health</p>
      </div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Total Products</p>
              <p className="text-3xl font-bold text-white">{inventory.length}</p>
            </div>
            <Package size={24} className="text-primary" />
          </div>
        </div>

        <div className="card border-danger/20 bg-danger/5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Critical Risk</p>
              <p className="text-3xl font-bold text-danger">{criticalItems}</p>
            </div>
            <AlertCircle size={24} className="text-danger" />
          </div>
        </div>

        <div className="card border-warning/20 bg-warning/5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">High Risk</p>
              <p className="text-3xl font-bold text-warning">{highRiskItems}</p>
            </div>
            <TrendingDown size={24} className="text-warning" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-secondary text-sm mb-2">Low Stock (7d)</p>
              <p className="text-3xl font-bold text-primary">{lowStockItems}</p>
            </div>
            <Package size={24} className="text-primary" />
          </div>
        </div>
      </motion.div>

      {/* Inventory Table */}
      <motion.div variants={itemVariants} className="card">
        <h2 className="text-lg font-semibold text-white mb-6">All Products</h2>
        <InventoryTable data={inventory} onSelectProduct={handleSelectProduct} />
      </motion.div>

      {/* Product Detail Drawer */}
      <ProductDrawer
        product={selectedProduct}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </motion.div>
  );
}
