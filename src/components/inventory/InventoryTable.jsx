import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Filter, Search } from "lucide-react";

const getRiskColor = (level) => {
  switch (level) {
    case "Critical":
      return "bg-danger/10 text-danger";
    case "High":
      return "bg-warning/10 text-warning";
    case "Medium":
      return "bg-primary/10 text-primary";
    default:
      return "bg-success/10 text-success";
  }
};

const getTrendIcon = (trend) => {
  switch (trend) {
    case "↑":
      return "text-success";
    case "↓":
      return "text-danger";
    default:
      return "text-secondary";
  }
};

export default function InventoryTable({ data = [], onSelectProduct = () => {} }) {
  const [sortBy, setSortBy] = useState("daysRemaining");
  const [filterRisk, setFilterRisk] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter and sort data
  let filtered = [...data];

  if (searchQuery) {
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (filterRisk) {
    filtered = filtered.filter((item) => item.riskLevel === filterRisk);
  }

  filtered.sort((a, b) => {
    if (sortBy === "daysRemaining") return a.daysRemaining - b.daysRemaining;
    if (sortBy === "riskLevel") {
      const order = { Critical: 0, High: 1, Medium: 2, Low: 3 };
      return order[a.riskLevel] - order[b.riskLevel];
    }
    if (sortBy === "currentStock") return a.currentStock - b.currentStock;
    return 0;
  });

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
          <input
            type="text"
            placeholder="Search by name or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text placeholder-secondary focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-text text-sm focus:outline-none focus:border-primary transition-colors"
          >
            <option value="daysRemaining">Sort by Days Remaining</option>
            <option value="riskLevel">Sort by Risk Level</option>
            <option value="currentStock">Sort by Stock</option>
          </select>

          <select
            value={filterRisk || ""}
            onChange={(e) => setFilterRisk(e.target.value || null)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-text text-sm focus:outline-none focus:border-primary transition-colors"
          >
            <option value="">All Risk Levels</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-background border-b border-border">
            <tr>
              <th className="text-left px-6 py-4 text-secondary font-semibold">Product</th>
              <th className="text-left px-6 py-4 text-secondary font-semibold">SKU</th>
              <th className="text-left px-6 py-4 text-secondary font-semibold">Warehouse</th>
              <th className="text-right px-6 py-4 text-secondary font-semibold">Stock</th>
              <th className="text-right px-6 py-4 text-secondary font-semibold">Daily Demand</th>
              <th className="text-right px-6 py-4 text-secondary font-semibold">Days Left</th>
              <th className="text-center px-6 py-4 text-secondary font-semibold">Risk</th>
              <th className="text-center px-6 py-4 text-secondary font-semibold">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                filtered.map((item, i) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onClick={() => onSelectProduct(item)}
                    className="hover:bg-border/50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4 text-white font-medium">{item.name}</td>
                    <td className="px-6 py-4 text-secondary text-xs">{item.sku}</td>
                    <td className="px-6 py-4 text-secondary">{item.warehouse}</td>
                    <td className="text-right px-6 py-4 text-white font-medium">
                      {item.currentStock.toLocaleString()}
                    </td>
                    <td className="text-right px-6 py-4 text-secondary">{item.dailyDemand}</td>
                    <td className="text-right px-6 py-4">
                      <span
                        className={`font-semibold ${
                          item.daysRemaining < 7
                            ? "text-danger"
                            : item.daysRemaining < 14
                            ? "text-warning"
                            : "text-success"
                        }`}
                      >
                        {item.daysRemaining}d
                      </span>
                    </td>
                    <td className="text-center px-6 py-4">
                      <span className={`badge ${getRiskColor(item.riskLevel)}`}>
                        {item.riskLevel}
                      </span>
                    </td>
                    <td className="text-center px-6 py-4">
                      <span className={`text-lg font-bold ${getTrendIcon(item.trend)}`}>
                        {item.trend}
                      </span>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center text-secondary">
                    No products found matching your criteria
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="text-sm text-secondary">
        Showing {filtered.length} of {data.length} products
      </div>
    </div>
  );
}
