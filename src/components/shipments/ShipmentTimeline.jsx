import React from "react";
import { motion } from "framer-motion";
import { Package, MapPin, Clock, AlertCircle, CheckCircle } from "lucide-react";

const getStatusColor = (status) => {
  switch (status) {
    case "Delivered":
      return { bg: "bg-success/10", text: "text-success", icon: CheckCircle };
    case "Delayed":
      return { bg: "bg-danger/10", text: "text-danger", icon: AlertCircle };
    case "In Transit":
      return { bg: "bg-primary/10", text: "text-primary", icon: Package };
    case "On Hold":
      return { bg: "bg-warning/10", text: "text-warning", icon: Clock };
    default:
      return { bg: "bg-secondary/10", text: "text-secondary", icon: Package };
  }
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case "Critical":
      return "bg-danger/10 text-danger";
    case "High":
      return "bg-warning/10 text-warning";
    case "Medium":
      return "bg-primary/10 text-primary";
    default:
      return "bg-secondary/10 text-secondary";
  }
};

export default function ShipmentTimeline({ shipments = [] }) {
  return (
    <div className="space-y-3">
      {shipments.length === 0 ? (
        <div className="text-center py-8 text-secondary">No shipments to display</div>
      ) : (
        shipments.map((shipment, i) => {
          const statusColor = getStatusColor(shipment.status);
          const StatusIcon = statusColor.icon;

          return (
            <motion.div
              key={shipment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                {/* Timeline Dot */}
                <div className="flex flex-col items-center gap-2">
                  <div className={`p-2 rounded-lg ${statusColor.bg}`}>
                    <StatusIcon size={18} className={statusColor.text} />
                  </div>
                  {i < shipments.length - 1 && (
                    <div className="w-1 h-8 bg-border rounded-full" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-white font-semibold">{shipment.id}</h3>
                      <p className="text-secondary text-xs mt-1">
                        {shipment.origin} → {shipment.destination}
                      </p>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      <span className={`badge ${statusColor.text}`}>
                        {shipment.status}
                      </span>
                      <span className={`badge ${getPriorityColor(shipment.priority)}`}>
                        {shipment.priority}
                      </span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div className="bg-background rounded p-2">
                      <p className="text-secondary text-xs mb-1">ETA</p>
                      <p className="text-white text-sm font-semibold">
                        {shipment.eta.toLocaleDateString()}
                      </p>
                    </div>

                    <div className="bg-background rounded p-2">
                      <p className="text-secondary text-xs mb-1">Items</p>
                      <p className="text-white text-sm font-semibold">
                        {shipment.items} units
                      </p>
                    </div>

                    {shipment.delay > 0 && (
                      <div className="bg-danger/5 border border-danger/20 rounded p-2">
                        <p className="text-secondary text-xs mb-1">Delay</p>
                        <p className="text-danger text-sm font-semibold">
                          +{shipment.delay}d
                        </p>
                      </div>
                    )}

                    {shipment.estimatedImpact > 0 && (
                      <div className="bg-warning/5 border border-warning/20 rounded p-2">
                        <p className="text-secondary text-xs mb-1">Impact</p>
                        <p className="text-warning text-sm font-semibold">
                          ${(shipment.estimatedImpact / 1000).toFixed(0)}K
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  {shipment.status === "In Transit" && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-secondary text-xs">Transit Progress</span>
                        <span className="text-primary text-xs font-semibold">65%</span>
                      </div>
                      <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "65%" }}
                          transition={{ duration: 1 }}
                          className="h-full bg-primary rounded-full"
                        />
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <button className="text-primary hover:underline text-xs font-medium">
                    View Details →
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })
      )}
    </div>
  );
}
