/**
 * Mock Data Generator for SupplySense AI
 * Generates realistic enterprise supply chain data
 */

// Supplier names
const SUPPLIERS = [
  "Precision Manufacturing Co.",
  "Global Logistics Ltd.",
  "TechSource International",
  "Direct Components Inc.",
  "Elite Materials Group",
  "Advanced Assembly Solutions",
  "Premier Supply Partners",
  "Integrated Parts Distribution",
  "NextGen Manufacturing",
  "Strategic Supplier Alliance",
];

// Product categories
const PRODUCTS = [
  { name: "Laptop Pro 15", sku: "LP-15-2024", category: "Electronics" },
  { name: "Wireless Mouse", sku: "WM-001-2024", category: "Accessories" },
  { name: "USB-C Cable", sku: "USB-C-001", category: "Cables" },
  { name: "Monitor 27\"", sku: "MON-27-4K", category: "Displays" },
  { name: "Mechanical Keyboard", sku: "KB-MECH-RGB", category: "Accessories" },
  { name: "External SSD 1TB", sku: "SSD-1TB-USB", category: "Storage" },
  { name: "USB Hub 7-Port", sku: "HUB-7PORT", category: "Accessories" },
  { name: "Laptop Stand", sku: "STAND-ADJ", category: "Accessories" },
  { name: "LED Desk Lamp", sku: "LAMP-LED-12W", category: "Lighting" },
  { name: "Webcam HD 1080P", sku: "CAM-1080P", category: "Electronics" },
  { name: "Headphones Pro", sku: "HP-PRO-BT", category: "Audio" },
  { name: "Phone Charger", sku: "CHG-20W", category: "Chargers" },
  { name: "Screen Protector", sku: "SP-GLASS", category: "Accessories" },
  { name: "Phone Case", sku: "CASE-RUBBER", category: "Cases" },
  { name: "Screen Cleaner", sku: "CLEAN-500ML", category: "Maintenance" },
  { name: "Wireless Charger", sku: "CHARGE-PAD", category: "Chargers" },
  { name: "Desktop Organizer", sku: "ORG-DESK-5", category: "Office" },
  { name: "Cable Manager", sku: "MGR-CLIP", category: "Office" },
  { name: "Laptop Bag", sku: "BAG-15IN", category: "Accessories" },
  { name: "Mouse Pad Large", sku: "PAD-XXL", category: "Accessories" },
  { name: "Monitor Arm", sku: "ARM-DUAL", category: "Mounting" },
  { name: "HDMI Cable", sku: "HDMI-2M", category: "Cables" },
  { name: "Ethernet Cable", sku: "ETH-CAT6-5M", category: "Cables" },
  { name: "Power Strip", sku: "PSU-6OUT", category: "Power" },
  { name: "Surge Protector", sku: "SPG-8WAY", category: "Power" },
  { name: "Desk Lamp USB", sku: "LAMP-USB", category: "Lighting" },
  { name: "Keyboard Wrist Rest", sku: "REST-WRIST", category: "Ergonomics" },
  { name: "Document Scanner", sku: "SCAN-DOC", category: "Office" },
  { name: "Portable Projector", sku: "PROJ-PORT", category: "Electronics" },
  { name: "USB Adapter Hub", sku: "ADAPT-MULTI", category: "Adapters" },
];

// Warehouse locations
const WAREHOUSES = [
  { name: "North Distribution Center", location: "Chicago, IL", capacity: 50000 },
  { name: "West Coast Hub", location: "Los Angeles, CA", capacity: 75000 },
  { name: "South Regional Center", location: "Atlanta, GA", capacity: 45000 },
  { name: "Northeast Processing Facility", location: "New Jersey, NJ", capacity: 60000 },
  { name: "Central Logistics Hub", location: "Dallas, TX", capacity: 55000 },
];

// Cities for shipping
const CITIES = [
  "New York, NY",
  "Los Angeles, CA",
  "Chicago, IL",
  "Houston, TX",
  "Phoenix, AZ",
  "Philadelphia, PA",
  "San Antonio, TX",
  "San Diego, CA",
  "Dallas, TX",
  "San Jose, CA",
];

const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max) => (Math.random() * (max - min) + min).toFixed(2);

// Generate mock suppliers
export const generateSuppliers = () => {
  return SUPPLIERS.map((name, i) => ({
    id: `SUP-${String(i + 1).padStart(3, "0")}`,
    name,
    riskScore: randomNumber(20, 95),
    onTimeDeliveryRate: randomNumber(75, 99),
    leadTimeDays: randomNumber(3, 45),
    fulfillmentRate: randomNumber(80, 99.9),
    qualityScore: randomNumber(85, 99),
    totalOrders: randomNumber(50, 500),
    lastOrderDate: new Date(Date.now() - randomNumber(1, 60) * 24 * 60 * 60 * 1000),
  }));
};

// Generate mock products with inventory
export const generateInventory = (warehouses) => {
  return PRODUCTS.map((product, i) => ({
    id: `PRD-${String(i + 1).padStart(4, "0")}`,
    name: product.name,
    sku: product.sku,
    category: product.category,
    warehouse: randomElement(warehouses).name,
    currentStock: randomNumber(100, 5000),
    incomingStock: randomNumber(0, 1000),
    dailyDemand: randomNumber(5, 100),
    daysRemaining: randomNumber(2, 120),
    riskLevel: randomElement(["Low", "Medium", "High", "Critical"]),
    trend: randomElement(["↑", "↓", "→"]),
    reorderPoint: randomNumber(50, 500),
    lastRestockDate: new Date(Date.now() - randomNumber(1, 30) * 24 * 60 * 60 * 1000),
  }));
};

// Generate mock warehouses
export const generateWarehouses = () => {
  return WAREHOUSES.map((wh, i) => ({
    id: `WH-${String(i + 1).padStart(2, "0")}`,
    name: wh.name,
    location: wh.location,
    capacity: wh.capacity,
    currentUtilization: randomNumber(40, 95),
    inventory: randomNumber(10000, 40000),
    activeOrders: randomNumber(20, 100),
    riskScore: randomNumber(10, 80),
    efficiency: randomNumber(70, 99),
  }));
};

// Generate mock shipments
export const generateShipments = () => {
  const shipments = [];
  const statuses = ["In Transit", "Delayed", "Scheduled", "Delivered", "On Hold"];
  
  for (let i = 0; i < 50; i++) {
    const createdDate = new Date(Date.now() - randomNumber(1, 60) * 24 * 60 * 60 * 1000);
    const eta = new Date(createdDate.getTime() + randomNumber(3, 30) * 24 * 60 * 60 * 1000);
    const status = randomElement(statuses);
    
    shipments.push({
      id: `SHP-${String(i + 1).padStart(6, "0")}`,
      origin: randomElement(WAREHOUSES).location,
      destination: randomElement(CITIES),
      eta: eta,
      status: status,
      delay: status === "Delayed" ? randomNumber(1, 14) : 0,
      estimatedImpact: status === "Delayed" ? randomNumber(1000, 50000) : 0,
      priority: randomElement(["Low", "Medium", "High", "Critical"]),
      createdDate: createdDate,
      items: randomNumber(5, 100),
    });
  }
  
  return shipments;
};

// Generate mock demand forecast
export const generateDemandForecast = () => {
  const forecast = [];
  const today = new Date();
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    forecast.push({
      date: date.toISOString().split("T")[0],
      predicted: randomNumber(500, 3000),
      confidence: randomNumber(75, 99),
      actual: i < 5 ? randomNumber(500, 3000) : null,
      seasonality: Math.sin(i / 7) * 500,
    });
  }
  
  return forecast;
};

// Generate mock alerts
export const generateAlerts = () => {
  const alerts = [];
  const causes = [
    "Supplier delay detected",
    "Inventory below reorder point",
    "Warehouse capacity exceeded",
    "Shipment delayed 5+ days",
    "Demand spike detected",
    "Quality issue reported",
    "Customs hold",
    "Weather disruption",
  ];
  
  for (let i = 0; i < 15; i++) {
    const level = randomElement(["Critical", "High", "Medium", "Low"]);
    
    alerts.push({
      id: `ALT-${String(i + 1).padStart(5, "0")}`,
      title: randomElement(causes),
      level,
      cause: randomElement(causes),
      businessImpact: `$${randomNumber(1, 100)}K potential loss`,
      suggestedAction: "Review and take corrective action",
      timestamp: new Date(Date.now() - randomNumber(1, 72) * 60 * 60 * 1000),
      status: randomElement(["New", "Acknowledged", "Resolved"]),
    });
  }
  
  return alerts;
};

// Generate historical sales data
export const generateHistoricalSales = () => {
  const sales = [];
  const today = new Date();
  
  for (let i = 0; i < 365; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (365 - i));
    
    sales.push({
      date: date.toISOString().split("T")[0],
      revenue: randomNumber(50000, 150000),
      orders: randomNumber(100, 500),
      units: randomNumber(500, 3000),
    });
  }
  
  return sales;
};

// Generate all mock data
export const generateAllMockData = () => {
  const warehouses = generateWarehouses();
  
  return {
    suppliers: generateSuppliers(),
    inventory: generateInventory(warehouses),
    warehouses,
    shipments: generateShipments(),
    demandForecast: generateDemandForecast(),
    alerts: generateAlerts(),
    historicalSales: generateHistoricalSales(),
    generatedAt: new Date(),
  };
};
