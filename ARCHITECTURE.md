# SupplySense AI - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE (React)                   │
│                                                             │
│  ┌────────────────────────────────────────────────────┐   │
│  │            Responsive UI Layer                      │   │
│  │  ┌─────────┬──────────┬─────────┬──────────┐      │   │
│  │  │Dashboard│Inventory │Suppliers│Shipments │ ...  │   │
│  │  └─────────┴──────────┴─────────┴──────────┘      │   │
│  └────────────────────────────────────────────────────┘   │
│                          ▲                                  │
│                          │ React Router                     │
│                          │                                  │
└──────────────────────────┼──────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐      ┌──────▼─────┐    ┌─────▼──────┐
   │ Context │      │Components  │    │   Pages    │
   │  Layer  │      │  (Reusable)│    │(Full Page) │
   │ (Global │      └────────────┘    └────────────┘
   │  State) │
   └─────────┘
        │
        │
        ▼
   ┌────────────────────────────┐
   │   Data Service Layer       │
   │   ┌──────────────────────┐ │
   │   │ dataService.js       │ │
   │   │ - getInventory()     │ │
   │   │ - getSuppliers()     │ │
   │   │ - getShipments()     │ │
   │   │ - getWarehouses()    │ │
   │   │ - getAlerts()        │ │
   │   │ - getMetrics()       │ │
   │   └──────────────────────┘ │
   └────────────────────────────┘
        │
        ▼
   ┌────────────────────────────────────┐
   │  Mock Data Generator               │
   │  (Can be replaced with real API)   │
   │  ┌──────────────────────────────┐ │
   │  │ mockDataGenerator.js          │ │
   │  │ - generateInventory()         │ │
   │  │ - generateSuppliers()         │ │
   │  │ - generateShipments()         │ │
   │  │ - generateWarehouses()        │ │
   │  │ - generateDemandForecast()    │ │
   │  │ - generateAlerts()            │ │
   │  └──────────────────────────────┘ │
   └────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagram

### Simple Flow (Mock Data)
```
Component
   │
   ├─ useEffect() hooks
   │
   ├─ calls dataService.getInventory()
   │
   ├─ dataService calls generator
   │
   ├─ mockDataGenerator.generateInventory()
   │
   ├─ Returns data[]
   │
   ├─ setState(data)
   │
   └─ Component renders with data
```

### With Real Backend
```
Component
   │
   ├─ useEffect() hooks
   │
   ├─ calls dataService.getInventory()
   │
   ├─ dataService calls fetch()
   │
   ├─ Fetch hits: http://localhost:8000/api/inventory
   │
   ├─ Backend returns JSON
   │
   ├─ setState(data)
   │
   └─ Component renders with data
```

### With AI Integration
```
User asks question
   │
   ├─ AICopilot captures input
   │
   ├─ Intent Classifier detects type
   │
   ├─ Context Builder selects relevant data:
   │  ├─ Inventory + Forecast + Demand
   │  ├─ OR Suppliers + Performance
   │  └─ OR Warehouses + Orders
   │
   ├─ API call to Gemini with context
   │
   ├─ Gemini generates response
   │
   ├─ Format response with:
   │  ├─ Summary
   │  ├─ Key Findings
   │  ├─ Business Impact
   │  └─ Recommendations
   │
   └─ Display in chat UI
```

---

## 📦 Component Hierarchy

```
App
├── AppProvider (Context)
└── MainLayout
    ├── Sidebar (Navigation)
    ├── TopNav (Header)
    └── Routes (React Router)
        ├── Dashboard
        │   ├── KPI Cards
        │   ├── Charts
        │   └── Alert Banner
        │
        ├── InventoryIntelligence
        │   ├── Summary Cards
        │   ├── InventoryTable
        │   │   └── Filter/Sort
        │   └── ProductDrawer
        │       ├── Stock Metrics
        │       ├── Risk Assessment
        │       ├── Stock Chart
        │       └── AI Recommendation
        │
        ├── SupplierIntelligence
        │   ├── Summary Cards
        │   ├── SupplierCards (Grid)
        │   └── SupplierModal
        │       ├── Metrics Grid
        │       ├── Performance Chart
        │       └── AI Recommendation
        │
        ├── ShipmentMonitoring
        │   ├── KPI Cards
        │   ├── Filters
        │   └── ShipmentTimeline
        │       └── Shipment Items
        │
        ├── WarehouseIntelligence
        │   └── Warehouse Cards (Grid)
        │       └── Utilization Bar
        │
        ├── DemandForecast
        │   ├── KPI Cards
        │   └── Line Chart
        │
        ├── AICopilotMain
        │   ├── Message List
        │   └── Input Controls
        │
        ├── ExecutiveReports2
        │   ├── Report Generator Cards
        │   └── Recent Reports List
        │
        ├── AlertCenter2
        │   ├── Alert KPIs
        │   ├── Filter Buttons
        │   └── Alert Cards
        │
        ├── Settings2
        │   ├── Account Settings
        │   ├── Notification Prefs
        │   └── Data Management
        │
        └── NotificationCenter (Toast notifications)
```

---

## 🗄️ State Management

### Context API Structure
```
AppContext
├── sidebarOpen (boolean)
├── notifications (array)
│   └── { id, message, type, duration }
├── theme (string)
├── toggleSidebar()
├── addNotification()
└── removeNotification()
```

### Local Component State
```
Dashboard
├── metrics (object)
├── loading (boolean)
└── refresh interval

InventoryIntelligence
├── inventory (array)
├── loading (boolean)
├── selectedProduct (object)
└── drawerOpen (boolean)

AICopilotMain
├── messages (array)
├── input (string)
└── loading (boolean)
```

---

## 🔌 API/Service Layer

### dataService.js Interface
```javascript
// Suppliers
getSuppliers() → Promise<Supplier[]>
getSupplierById(id) → Promise<Supplier>

// Inventory
getInventory(filters?) → Promise<Product[]>
getInventoryById(id) → Promise<Product>

// Warehouses
getWarehouses() → Promise<Warehouse[]>
getWarehouseById(id) → Promise<Warehouse>

// Shipments
getShipments(filters?) → Promise<Shipment[]>
getShipmentById(id) → Promise<Shipment>

// Demand
getDemandForecast(days) → Promise<Forecast[]>

// Alerts
getAlerts(level?) → Promise<Alert[]>
dismissAlert(id) → Promise<Response>

// Analytics
getDashboardMetrics() → Promise<Metrics>
getHistoricalSales() → Promise<Sales[]>

// Search
searchProducts(query) → Promise<Product[]>
searchSuppliers(query) → Promise<Supplier[]>
```

---

## 🎨 Component Types

### Page Components (Full Page)
```
- Dashboard.jsx
- InventoryIntelligence.jsx
- SupplierIntelligence.jsx
- ShipmentMonitoring.jsx
- WarehouseIntelligence.jsx
- DemandForecast.jsx
- AICopilotMain.jsx
- ExecutiveReports2.jsx
- AlertCenter2.jsx
- Settings2.jsx
```

### Layout Components
```
- MainLayout.jsx (Main container)
- Sidebar.jsx (Navigation)
- TopNav.jsx (Header/Controls)
```

### Feature Components (Reusable)
```
- InventoryTable.jsx
- ProductDrawer.jsx
- SupplierCard.jsx
- SupplierModal.jsx
- ShipmentTimeline.jsx
- NotificationCenter.jsx
```

---

## 🔄 Request/Response Cycle

### 1. Component Mount
```javascript
useEffect(() => {
  fetchData();  // Initial load
  
  const interval = setInterval(fetchData, 10000);  // Auto-refresh
  return () => clearInterval(interval);
}, []);
```

### 2. Data Service
```javascript
async getInventory(filters) {
  const data = initializeMockData();
  return new Promise(resolve => {
    setTimeout(() => {
      let inventory = [...data.inventory];
      // Apply filters
      resolve(inventory);
    }, 300);  // Simulate network latency
  });
}
```

### 3. Component Update
```javascript
setInventory(data);  // Update state
setLoading(false);   // Show content
```

### 4. Render with Data
```javascript
return (
  <Table data={inventory} />
);
```

---

## 📊 Data Models

### Product
```javascript
{
  id: "PRD-0001",
  name: "Laptop Pro 15",
  sku: "LP-15-2024",
  category: "Electronics",
  warehouse: "North Distribution Center",
  currentStock: 450,
  incomingStock: 200,
  dailyDemand: 90,
  daysRemaining: 5,
  riskLevel: "Critical",
  trend: "↓",
  reorderPoint: 100,
  lastRestockDate: Date,
}
```

### Supplier
```javascript
{
  id: "SUP-001",
  name: "Precision Manufacturing Co.",
  riskScore: 35,
  onTimeDeliveryRate: 95,
  leadTimeDays: 5,
  fulfillmentRate: 97,
  qualityScore: 96,
  totalOrders: 250,
  lastOrderDate: Date,
}
```

### Shipment
```javascript
{
  id: "SHP-000001",
  origin: "Chicago, IL",
  destination: "New York, NY",
  eta: Date,
  status: "In Transit",
  delay: 0,
  estimatedImpact: 0,
  priority: "High",
  createdDate: Date,
  items: 50,
}
```

### Alert
```javascript
{
  id: "ALT-00001",
  title: "Inventory below reorder point",
  level: "Critical",
  cause: "Increased demand",
  businessImpact: "$50K potential loss",
  suggestedAction: "Initiate emergency reorder",
  timestamp: Date,
  status: "New",
}
```

---

## 🚀 Deployment Architecture

### Development
```
Local Machine
├── npm run dev
├── Port: 5174
├── Hot reload: Enabled
└── Mock data: In-memory
```

### Production - Vercel
```
Vercel Edge
├── Builds on push
├── CDN: Global
├── SSL: Automatic
├── Serverless Functions: Optional
└── Logs: Streamable
```

### Production - Docker
```
Docker Container
├── Base: node:18-alpine
├── Build: npm run build
├── Serve: npm run preview
├── Port: 3000
└── Volume: dist/
```

### With Backend
```
                    ┌─────────────────┐
                    │   React App     │
                    │  (Vercel/CDN)   │
                    └────────┬────────┘
                             │ HTTP
                             │ /api/*
                    ┌────────▼────────┐
                    │  FastAPI/Node   │
                    │   (Heroku/AWS)  │
                    └────────┬────────┘
                             │ SQL
                    ┌────────▼────────┐
                    │   PostgreSQL    │
                    │   (RDS/Cloud)   │
                    └─────────────────┘
```

---

## 🔐 Authentication Flow (Future)

```
User
  │
  ├─ Enters credentials
  │
  ├─ POST /auth/login
  │
  ├─ Server validates
  │
  ├─ Returns JWT token
  │
  ├─ Store in localStorage
  │
  ├─ Add to Authorization header
  │
  ├─ GET /api/inventory
  │   (With Authorization: Bearer <token>)
  │
  ├─ Server validates token
  │
  └─ Returns protected data
```

---

## 🎯 Performance Optimization

### Code Splitting
```javascript
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Inventory = React.lazy(() => import("./pages/InventoryIntelligence"));

// Load only when needed
<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

### Memoization
```javascript
const SupplierCard = React.memo(({ supplier }) => {
  return <div>{supplier.name}</div>;
});
```

### Auto-refresh Strategy
```javascript
// Dashboard: Every 10 seconds
// Shipments: Every 10 seconds
// Alerts: Every 5 seconds
// Forecast: Every 30 seconds
```

---

## 🔄 Integration Points

### Replace Mock with Real API
```javascript
// Before
const data = generateAllMockData();

// After
const response = await fetch('/api/inventory');
const data = await response.json();
```

### Add Gemini AI
```javascript
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });
const response = await model.generateContent(prompt);
```

### Connect Database
```javascript
// Use Supabase, Firebase, or MongoDB
const response = await fetch('/api/inventory?where=riskLevel=Critical');
```

---

## 📈 Scalability Path

```
Phase 1: Current
├── Mock data
├── Single-user
└── Local development

Phase 2: Add Backend
├── FastAPI/Node
├── Mock database
└── Real API endpoints

Phase 3: Production Ready
├── Real database (PostgreSQL)
├── User authentication
├── API rate limiting
└── Global CDN

Phase 4: Enterprise
├── Multi-tenant
├── Advanced analytics
├── Custom dashboards
└── Enterprise SSO
```

---

## 🎯 Key Architectural Decisions

1. **Context API vs Redux** - Chosen Context for simplicity
2. **Mock Data vs Real API** - Mock data for demo, easily swappable
3. **Tailwind vs SASS** - Tailwind for utility-first styling
4. **Recharts vs D3** - Recharts for React integration
5. **Vite vs CRA** - Vite for speed and modern tooling

---

This architecture is designed to be:
- ✅ **Scalable** - Easily add more features
- ✅ **Maintainable** - Clear separation of concerns
- ✅ **Testable** - Modular components
- ✅ **Deployable** - Works with any hosting
- ✅ **Extensible** - Easy to integrate APIs

---

**Last Updated:** July 2024
**Version:** 1.0.0 Architecture
