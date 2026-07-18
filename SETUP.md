# SupplySense AI - Setup & Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Git
- (Optional) Python 3.8+ for backend

### 1. Installation

```bash
# Clone repository
git clone <repo-url>
cd supplysense-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 📦 Project Structure

### Frontend (`/src`)
- **pages/** - Full-page components (Dashboard, Inventory, etc.)
- **components/** - Reusable UI components organized by feature
- **services/** - Data fetching and API services
- **context/** - Global state management
- **utils/** - Helper functions and mock data generation
- **hooks/** - Custom React hooks

### Backend (`/backend`) - Optional
- FastAPI-based REST API
- Mock data endpoints
- AI/Gemini integration point

---

## 🎨 Theming

### Apply Custom Colors
Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      background: "#09090B",
      surface: "#111111",
      border: "#27272A",
      primary: "#4F46E5",
      success: "#22C55E",
      warning: "#F59E0B",
      danger: "#EF4444",
      text: "#FFFFFF",
      secondary: "#A1A1A6",
    },
  },
}
```

### Global Styles
Edit `src/index.css` for base styling, animations, and utility classes.

---

## 🔧 Configuration

### Environment Variables
Create `.env.local`:

```env
VITE_API_URL=http://localhost:8000/api
VITE_GEMINI_API_KEY=your-key-here
```

### API Base URL
Update in `src/services/dataService.js`:

```javascript
const API_BASE = process.env.VITE_API_URL || "http://localhost:5173/mock";
```

---

## 📊 Data Flow

### Mock Data
```
mockDataGenerator.js (generates realistic data)
    ↓
dataService.js (provides API-like interface)
    ↓
React components (consume through hooks)
```

### With Real API
```
Backend API (FastAPI/Node.js)
    ↓
dataService.js (fetch calls)
    ↓
React components
```

### With AI Integration
```
Component → AI Copilot
    ↓
Context Builder (selects relevant data)
    ↓
Gemini API
    ↓
Response display
```

---

## 🛠️ Development

### Create New Page
1. Create file in `src/pages/NewPage.jsx`
2. Add route in `src/AppNew.jsx`
3. Add menu item in `src/components/layout/Sidebar.jsx`

### Create New Component
1. Create folder in `src/components/feature/`
2. Add component file `ComponentName.jsx`
3. Import and use in pages

### Add Data Service
1. Add method to `src/services/dataService.js`
2. Import in component
3. Call via `dataService.methodName()`

---

## 🚢 Deployment

### Build
```bash
npm run build
```

Creates optimized bundle in `dist/` folder.

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop dist/ folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

### GitHub Pages
```bash
npm run build
# Push dist/ to gh-pages branch
```

---

## 🧪 Testing

### Run Tests (if added)
```bash
npm run test
```

### Build Check
```bash
npm run build
```

### Dev Server Check
```bash
npm run dev
```

---

## 🐛 Debugging

### React DevTools
Install React DevTools browser extension

### Network Debugging
- Open DevTools → Network tab
- Check API calls
- Monitor data payloads

### Console Logs
All components log data to console for debugging:
```javascript
console.log("Fetching inventory:", data);
```

---

## 📱 Responsive Design Testing

### Chrome DevTools
1. Press F12 → Toggle Device Toolbar
2. Test on iPhone, iPad, Android breakpoints

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

---

## 🔐 Security Notes

### Before Production
1. Remove console.logs
2. Add authentication
3. Implement rate limiting
4. Use HTTPS only
5. Validate all inputs
6. Add CORS properly
7. Secure API keys

### API Keys
Never commit `.env.local` - add to `.gitignore`

---

## 📈 Performance Tips

### Optimization Checklist
- ✅ Code splitting via React.lazy()
- ✅ Image optimization
- ✅ CSS minification (via Vite)
- ✅ Gzip compression
- ✅ Cache headers

### Monitor with Lighthouse
```bash
npm run build
npx lighthouse http://localhost:3000
```

---

## 🔗 Integration Points

### Add Backend API
Replace mock data calls in `dataService.js`:

```javascript
// Before (mock)
const data = generateAllMockData();

// After (API)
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

### Add Database
Option 1: Supabase (PostgreSQL)
Option 2: MongoDB Atlas
Option 3: Firebase Firestore

---

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org)
- [Vite Guide](https://vitejs.dev)

### UI Inspiration
- Linear.app
- Vercel Dashboard
- Stripe Dashboard
- Notion

---

## 🆘 Common Issues

### Port Already in Use
```bash
# Kill process on port 5173
lsof -i :5173
kill -9 <PID>
```

### npm install Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run build -- --debug
```

### CSS Not Applying
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check Tailwind config

---

## 📞 Support

For issues:
1. Check existing issues on GitHub
2. Review error console
3. Check network tab in DevTools
4. Try dev server rebuild

---

## 🎯 Checklist for Production

- [ ] Environment variables configured
- [ ] API endpoints updated
- [ ] Authentication implemented
- [ ] Error handling added
- [ ] Loading states tested
- [ ] Mobile responsiveness verified
- [ ] Performance optimized
- [ ] Security audit completed
- [ ] Build tested locally
- [ ] Deployment tested on staging

---

**Ready to deploy? You're all set! 🚀**
