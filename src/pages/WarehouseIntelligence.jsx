import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Warehouse, BarChart3, AlertCircle } from "lucide-react";
import dataService from "../services/dataService";

export default function WarehouseIntelligence() {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const data = await dataService.getWarehouses();
      setWarehouses(data);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) {
    return <div className="space-y-6"><h1 className="text-4xl font-bold text-white">Warehouse Intelligence</h1></div>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Warehouse Intelligence</h1>
        <p className="text-secondary">Warehouse capacity and fulfillment optimization</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {warehouses.map((wh) => (
          <div key={wh.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold">{wh.name}</h3>
                <p className="text-secondary text-xs mt-1">{wh.location}</p>
              </div>
              <Warehouse size={20} className="text-primary" />
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-secondary text-xs">Utilization</span>
                  <span className="text-white text-sm font-bold">{wh.currentUtilization}%</span>
                </div>
                <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${wh.currentUtilization}%` }}
                    transition={{ duration: 0.8 }}
                    className="bg-primary h-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-background p-2 rounded">
                  <p className="text-secondary">Inventory</p>
                  <p className="text-white font-bold">{(wh.inventory / 1000).toFixed(0)}K</p>
                </div>
                <div className="bg-background p-2 rounded">
                  <p className="text-secondary">Orders</p>
                  <p className="text-white font-bold">{wh.activeOrders}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-border">
                <span className="text-secondary text-xs">Risk: {wh.riskScore}%</span>
                <span className="text-primary text-xs font-medium">Details →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
