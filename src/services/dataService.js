import { generateAllMockData } from "../utils/mockDataGenerator";

let cachedData = null;

/**
 * Initialize mock data
 */
const initializeMockData = () => {
  if (!cachedData) {
    cachedData = generateAllMockData();
    // Simulate live updates every 5-10 seconds
    setInterval(() => {
      if (cachedData && cachedData.shipments) {
        cachedData.shipments = cachedData.shipments.map((shipment) => {
          const randomUpdate = Math.random();
          if (randomUpdate > 0.9) {
            return {
              ...shipment,
              status: ["In Transit", "Scheduled", "Delayed"][Math.floor(Math.random() * 3)],
            };
          }
          return shipment;
        });
      }
    }, 7000);
  }
  return cachedData;
};

/**
 * Data Service - Simulates API calls to backend
 */
export const dataService = {
  // Supplier operations
  async getSuppliers() {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(() => resolve(data.suppliers), 300);
    });
  },

  async getSupplierById(id) {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(
        () =>
          resolve(
            data.suppliers.find((s) => s.id === id) || { error: "Supplier not found" }
          ),
        200
      );
    });
  },

  // Inventory operations
  async getInventory(filters = {}) {
    const data = initializeMockData();
    let inventory = [...data.inventory];

    if (filters.warehouse) {
      inventory = inventory.filter((i) => i.warehouse === filters.warehouse);
    }
    if (filters.riskLevel) {
      inventory = inventory.filter((i) => i.riskLevel === filters.riskLevel);
    }

    return new Promise((resolve) => {
      setTimeout(() => resolve(inventory), 300);
    });
  },

  async getInventoryById(id) {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(
        () =>
          resolve(
            data.inventory.find((i) => i.id === id) || { error: "Product not found" }
          ),
        200
      );
    });
  },

  // Warehouse operations
  async getWarehouses() {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(() => resolve(data.warehouses), 300);
    });
  },

  async getWarehouseById(id) {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(
        () =>
          resolve(
            data.warehouses.find((w) => w.id === id) || { error: "Warehouse not found" }
          ),
        200
      );
    });
  },

  // Shipment operations
  async getShipments(filters = {}) {
    const data = initializeMockData();
    let shipments = [...data.shipments];

    if (filters.status) {
      shipments = shipments.filter((s) => s.status === filters.status);
    }
    if (filters.priority) {
      shipments = shipments.filter((s) => s.priority === filters.priority);
    }

    return new Promise((resolve) => {
      setTimeout(() => resolve(shipments), 300);
    });
  },

  async getShipmentById(id) {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(
        () =>
          resolve(
            data.shipments.find((s) => s.id === id) || { error: "Shipment not found" }
          ),
        200
      );
    });
  },

  // Demand forecast operations
  async getDemandForecast(days = 30) {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(() => resolve(data.demandForecast.slice(0, days)), 300);
    });
  },

  // Alert operations
  async getAlerts(level = null) {
    const data = initializeMockData();
    let alerts = [...data.alerts];

    if (level) {
      alerts = alerts.filter((a) => a.level === level);
    }

    return new Promise((resolve) => {
      setTimeout(() => resolve(alerts), 300);
    });
  },

  async dismissAlert(id) {
    const data = initializeMockData();
    const alert = data.alerts.find((a) => a.id === id);
    if (alert) {
      alert.status = "Resolved";
    }

    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true }), 200);
    });
  },

  // Analytics operations
  async getDashboardMetrics() {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(() => {
        const atRiskCount = data.inventory.filter(
          (i) => i.riskLevel === "High" || i.riskLevel === "Critical"
        ).length;
        const delayedShipments = data.shipments.filter(
          (s) => s.status === "Delayed"
        ).length;

        resolve({
          totalProducts: data.inventory.length,
          productsAtRisk: atRiskCount,
          delayedShipments,
          activeSuppliers: data.suppliers.length,
          warehouseUtilization: Math.round(
            data.warehouses.reduce((sum, w) => sum + w.currentUtilization, 0) /
              data.warehouses.length
          ),
          potentialRevenueImpact: delayedShipments * 5000,
          inventoryHealth: Math.round(
            ((data.inventory.length - atRiskCount) / data.inventory.length) * 100
          ),
          serviceLevel: randomNumber(95, 99.5),
        });
      }, 400);
    });
  },

  // Historical data for charts
  async getHistoricalSales() {
    const data = initializeMockData();
    return new Promise((resolve) => {
      setTimeout(() => resolve(data.historicalSales), 300);
    });
  },

  // Search operations
  async searchProducts(query) {
    const data = initializeMockData();
    const results = data.inventory.filter(
      (i) =>
        i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.sku.toLowerCase().includes(query.toLowerCase())
    );

    return new Promise((resolve) => {
      setTimeout(() => resolve(results), 200);
    });
  },

  async searchSuppliers(query) {
    const data = initializeMockData();
    const results = data.suppliers.filter((s) =>
      s.name.toLowerCase().includes(query.toLowerCase())
    );

    return new Promise((resolve) => {
      setTimeout(() => resolve(results), 200);
    });
  },
};

// Helper function
const randomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export default dataService;
