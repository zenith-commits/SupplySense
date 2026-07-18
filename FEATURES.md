# SupplySense AI - Feature Documentation

## 🎯 Product Overview

**SupplySense AI** is an AI-powered operational decision-support platform that helps businesses detect, predict, explain, and resolve supply chain disruptions before they impact customers.

**Tagline:** Predict. Prioritize. Prevent.

---

## 📊 Core Modules

### 1. **Dashboard** ✅
- **Real-time KPIs**: Total products, products at risk, delayed shipments, revenue protected
- **Live metrics**: Warehouse utilization, inventory health, service level
- **Auto-refresh**: Metrics update every 10 seconds
- **Animated counters**: Smooth number animations
- **Alert banner**: Displays active issues at a glance

### 2. **Inventory Intelligence** ✅
- **Inventory table** with filtering, sorting, searching
- **Summary cards**: Total products, critical risk items, low stock alerts
- **Product detail drawer**: 
  - Stock levels and incoming inventory
  - Risk assessment with AI recommendations
  - 30-day historical stock trend chart
  - Reorder point management
- **Smart risk scoring**: Auto-flags critical items

### 3. **Supplier Intelligence** ✅
- **Supplier cards** displaying:
  - Risk score with animated progress bar
  - On-time delivery rate
  - Lead time and fulfillment rate
  - Quality score
  - Total orders count
- **Detailed supplier modal**:
  - 6-month performance trend chart
  - Contract status
  - AI-generated recommendations
  - Contact information

### 4. **Shipment Monitoring** ✅
- **Real-time shipment timeline** with animated status indicators
- **Shipment metrics**: In transit, delayed, delivered counts
- **Risk impact calculation**: Estimated financial impact of delays
- **Animated progress bars** for in-transit shipments
- **Filters**: By status and priority level
- **Visual priority badges**: Critical, High, Medium, Low

### 5. **Warehouse Intelligence** ✅
- **Warehouse utilization cards**:
  - Live capacity tracking
  - Current inventory levels
  - Active orders count
  - Risk score per warehouse
- **Animated utilization bars**
- **Location-based warehouse data**

### 6. **Demand Forecast** ✅
- **30-day demand forecast chart** using Recharts
- **Predicted vs. actual demand** comparison
- **Confidence scoring** for forecast accuracy
- **Demand spike detection** alerts
- **Seasonal trend analysis**

### 7. **Alert Center** ✅
- **Priority-based alerts**: Critical, High, Medium, Low
- **Alert filtering** by severity level
- **Live alert dismissal**
- **Business impact calculations**
- **Suggested action recommendations**
- **Color-coded severity indicators**

### 8. **AI Copilot** ✅
- **Chat interface** for supply chain Q&A
- **Suggested questions** as quick shortcuts
- **Real-time responses** with typing animation
- **Message history** display
- **Loading states** with spinner animation
- **Example questions**:
  - "Which products will stock out next week?"
  - "Which suppliers are most likely to miss deliveries?"
  - "What's my supply chain health status?"

### 9. **Executive Reports** ✅
- **On-demand report generation**:
  - Weekly Health Summary
  - Monthly Analysis
  - Risk Assessment
  - Demand Forecast
- **Recent reports list** with export options
- **PDF export functionality** (UI placeholder)
- **Timestamp tracking**

### 10. **Settings** ✅
- **Account management**:
  - Email display
  - Role information
- **Notification preferences**:
  - Push notifications toggle
  - Email alerts toggle
- **Data management**:
  - Export data option
  - Backup functionality

---

## 🎨 Design System

### Color Palette
- **Background**: `#09090B` (Dark black)
- **Surface**: `#111111` (Dark gray)
- **Border**: `#27272A` (Gray)
- **Primary**: `#4F46E5` (Indigo)
- **Success**: `#22C55E` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)
- **Text**: `#FFFFFF` (White)
- **Secondary**: `#A1A1A6` (Light gray)

### Components
- Rounded cards with subtle borders
- Glassmorphism effects
- Smooth transitions (0.2-0.3s)
- Framer Motion animations
- Responsive grid layouts
- Mobile-first design

---

## 🔄 Data Management

### Mock Data Generation
- **30 Products** with realistic inventory levels
- **5 Warehouses** with capacity tracking
- **10 Suppliers** with performance metrics
- **50+ Shipments** with real-time status
- **12-month** historical sales data
- **30-day** demand forecast
- Auto-refreshing metrics every 5-10 seconds

### Data Service
All data flows through `src/services/dataService.js`:
- `getSuppliers()` - Fetch all suppliers
- `getInventory(filters)` - Get products with optional filtering
- `getWarehouses()` - Fetch warehouse data
- `getShipments(filters)` - Get shipments with status/priority filters
- `getDemandForecast(days)` - Get forecast for N days
- `getAlerts(level)` - Get alerts filtered by level
- `getDashboardMetrics()` - Get all dashboard KPIs
- `searchProducts(query)` - Search inventory
- `searchSuppliers(query)` - Search suppliers

---

## 🧠 AI Architecture

### Intent Classification
AI requests are classified by type:
1. **Inventory Questions** → Send inventory + forecast + shipments
2. **Supplier Questions** → Send suppliers + shipments + performance
3. **Warehouse Questions** → Send warehouses + inventory + orders
4. **Executive Questions** → Send all datasets

### Context Building
Only relevant data is sent to AI to optimize tokens:
- Never send entire database
- Filter by relevance
- Include calculated metrics (risk scores, health scores)
- Add historical trends when needed

### Rule Engine
Pre-calculated metrics:
- **Days Remaining** = CurrentStock / DailyDemand
- **Risk Scores** = Dynamic calculation based on multiple factors
- **Supplier Scores** = Performance-based ratings
- **Warehouse Utilization** = Current/Capacity ratio
- **Inventory Health** = % of non-at-risk products
- **Stockout Probability** = ML-predicted likelihood

---

## 🚀 Tech Stack

### Frontend
- **React** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Axios** - HTTP client

### State Management
- **React Context** - Global app state
- **useState/useEffect** - Component state

### Styling
- **Dark theme** with custom color palette
- **Responsive design** (Mobile, Tablet, Desktop)
- **Utility-first CSS** with TailwindCSS

---

## 📁 Project Structure

```
supplysense-ai/
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── inventory/
│   │   │   ├── InventoryTable.jsx
│   │   │   └── ProductDrawer.jsx
│   │   ├── suppliers/
│   │   │   ├── SupplierCard.jsx
│   │   │   └── SupplierModal.jsx
│   │   ├── shipments/
│   │   │   └── ShipmentTimeline.jsx
│   │   ├── warehouse/
│   │   ├── forecast/
│   │   ├── chat/
│   │   ├── reports/
│   │   ├── alerts/
│   │   ├── layout/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── TopNav.jsx
│   │   └── common/
│   │       └── NotificationCenter.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── InventoryIntelligence.jsx
│   │   ├── SupplierIntelligence.jsx
│   │   ├── ShipmentMonitoring.jsx
│   │   ├── WarehouseIntelligence.jsx
│   │   ├── DemandForecast.jsx
│   │   ├── AICopilotMain.jsx
│   │   ├── ExecutiveReports2.jsx
│   │   ├── AlertCenter2.jsx
│   │   └── Settings2.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── services/
│   │   └── dataService.js
│   ├── utils/
│   │   └── mockDataGenerator.js
│   ├── hooks/
│   │   └── useMockData.js
│   ├── App.jsx
│   └── index.css
├── backend/ (FastAPI - Optional)
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🎬 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Access at `http://localhost:5173`

### Build
```bash
npm run build
```

---

## ✨ Key Features

### Real-time Updates
- Dashboard metrics auto-refresh every 10 seconds
- Shipment status updates in real-time
- Live alert notifications

### Responsive Design
- Mobile-optimized sidebar (collapsible)
- Tablet-friendly layouts
- Desktop full-width dashboards
- Touch-friendly buttons and inputs

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- High contrast text

### Performance
- Lazy-loaded pages with React.lazy()
- Optimized re-renders
- Smooth CSS animations
- Lightweight icons (Lucide)

### UX/DX
- Animated transitions between pages
- Loading skeletons for async data
- Toast notifications for user feedback
- Intuitive sidebar navigation

---

## 🔮 Future Enhancements

1. **Gemini AI Integration** - Real ML-powered recommendations
2. **Real Database** - PostgreSQL/MongoDB backend
3. **User Authentication** - Auth0/Firebase
4. **Export to PDF** - Full report generation
5. **Advanced Filtering** - Date ranges, custom metrics
6. **Dashboards as Code** - Custom dashboard builder
7. **Mobile App** - React Native version
8. **WebSockets** - Real-time data streaming
9. **Webhooks** - Third-party integrations
10. **Multi-tenant** - SaaS multi-organization support

---

## 📝 Notes

- All data is currently mock-generated for demonstration
- The app features smooth animations and transitions
- Mobile experience is optimized and fully responsive
- Dark theme is applied throughout for reduced eye strain
- No external APIs required for demo (Gemini integration optional)

---

**Built with ❤️ as a production-quality AI supply chain platform**
