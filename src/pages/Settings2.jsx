import React, { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Bell, Shield, Database } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    darkMode: true,
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>

      <div className="space-y-4">
        {/* Account */}
        <div className="card">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Shield size={20} /> Account Settings
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-background rounded">
              <span className="text-white">Email</span>
              <span className="text-secondary">admin@supplysense.ai</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-background rounded">
              <span className="text-white">Role</span>
              <span className="text-secondary">Supply Chain Manager</span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Bell size={20} /> Notifications
          </h3>
          <div className="space-y-3">
            {[
              { label: "Push Notifications", key: "notifications" },
              { label: "Email Alerts", key: "emailAlerts" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-3 bg-background rounded">
                <span className="text-white">{item.label}</span>
                <button
                  onClick={() => handleToggle(item.key)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings[item.key] ? "bg-primary" : "bg-border"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Data */}
        <div className="card">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Database size={20} /> Data Management
          </h3>
          <button className="w-full px-4 py-2 bg-danger hover:bg-danger/90 text-white rounded-lg text-sm font-medium transition-colors">
            Export Data
          </button>
        </div>
      </div>
    </motion.div>
  );
}
