import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  Truck,
  Boxes,
  Warehouse,
  TrendingUp,
  MessageCircle,
  FileText,
  AlertCircle,
  Settings,
  BarChart3,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Inventory", icon: Package, path: "/inventory" },
  { label: "Suppliers", icon: BarChart3, path: "/suppliers" },
  { label: "Shipments", icon: Truck, path: "/shipments" },
  { label: "Warehouse", icon: Warehouse, path: "/warehouse" },
  { label: "Forecast", icon: TrendingUp, path: "/forecast" },
  { label: "AI Copilot", icon: MessageCircle, path: "/copilot" },
  { label: "Reports", icon: FileText, path: "/reports" },
  { label: "Alerts", icon: AlertCircle, path: "/alerts" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-surface border border-border rounded-lg text-text hover:bg-border transition-colors"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -256 }}
        animate={{ x: sidebarOpen ? 0 : -256 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-surface border-r border-border z-40 overflow-y-auto flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 size={20} className="text-white" />
            </div>
            <span className="text-lg font-bold text-white">SupplySense</span>
          </Link>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  active
                    ? "bg-primary text-white"
                    : "text-secondary hover:bg-border hover:text-text"
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
                {active && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 w-1 h-8 bg-primary rounded-r"
                    initial={false}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2">
          <p className="text-xs text-secondary px-2">v1.0.0</p>
          <p className="text-xs text-secondary px-2">© 2024 SupplySense AI</p>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
        />
      )}
    </>
  );
}
