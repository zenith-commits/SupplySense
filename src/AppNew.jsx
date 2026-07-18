import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import InventoryIntelligence from "./pages/InventoryIntelligence";
import SupplierIntelligence from "./pages/SupplierIntelligence";
import ShipmentMonitoring from "./pages/ShipmentMonitoring";
import WarehouseIntelligence from "./pages/WarehouseIntelligence";
import DemandForecast from "./pages/DemandForecast";
import AICopilotMain from "./pages/AICopilotMain";
import ExecutiveReports2 from "./pages/ExecutiveReports2";
import AlertCenter2 from "./pages/AlertCenter2";
import Settings2 from "./pages/Settings2";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="inventory" element={<InventoryIntelligence />} />
            <Route path="suppliers" element={<SupplierIntelligence />} />
            <Route path="shipments" element={<ShipmentMonitoring />} />
            <Route path="warehouse" element={<WarehouseIntelligence />} />
            <Route path="forecast" element={<DemandForecast />} />
            <Route path="copilot" element={<AICopilotMain />} />
            <Route path="reports" element={<ExecutiveReports2 />} />
            <Route path="alerts" element={<AlertCenter2 />} />
            <Route path="settings" element={<Settings2 />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
