import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AppProvider } from "./context/AppContext";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import SplashScreen from "./pages/SplashScreen";

import Dashboard from "./pages/Dashboard";
import InventoryIntelligence from "./pages/InventoryIntelligence";
import SupplierIntelligence from "./pages/SupplierIntelligence";
import ShipmentMonitoring from "./pages/ShipmentMonitoring";
import WarehouseIntelligence from "./pages/WarehouseIntelligence";
import DemandForecast from "./pages/DemandForecast";
import AICopilot from "./pages/AICopilot2";
import ExecutiveReports from "./pages/ExecutiveReports2";
import AlertCenter from "./pages/AlertCenter2";
import Settings from "./pages/Settings2";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>

          {/* ================= PUBLIC ROUTES ================= */}

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* ================= LOADING SCREEN ================= */}

          <Route
            path="/loading"
            element={
              <ProtectedRoute>
                <SplashScreen />
              </ProtectedRoute>
            }
          />

          {/* ================= MAIN APPLICATION ================= */}

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route
              index
              element={<Navigate to="/dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<Dashboard />}
            />

            <Route
              path="inventory"
              element={<InventoryIntelligence />}
            />

            <Route
              path="suppliers"
              element={<SupplierIntelligence />}
            />

            <Route
              path="shipments"
              element={<ShipmentMonitoring />}
            />

            <Route
              path="warehouse"
              element={<WarehouseIntelligence />}
            />

            <Route
              path="forecast"
              element={<DemandForecast />}
            />

            <Route
              path="copilot"
              element={<AICopilot />}
            />

            <Route
              path="reports"
              element={<ExecutiveReports />}
            />

            <Route
              path="alerts"
              element={<AlertCenter />}
            />

            <Route
              path="settings"
              element={<Settings />}
            />

          </Route>

          {/* ================= FALLBACK ================= */}

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />

        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;