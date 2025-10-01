# 🚀 Quick Reference Card

## One-Line Start
```bash
./start.sh
```
or
```bash
npm run dev
```

## Essential Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Environment Configuration
```bash
# .env file
VITE_API_BASE_URL=http://localhost:5000
```

## Project Structure (Quick Map)
```
src/
├── components/          # React components
│   ├── Sidebar.jsx     # Filters & results
│   ├── LeafletMap.jsx  # OSM map
│   └── ArcGISMap.jsx   # Esri map
├── services/           # API layer
│   └── burgerApi.js    # RTK Query
├── store/              # Redux store
│   ├── index.js        # Store config
│   └── appSlice.js     # App state
├── App.jsx             # Main component
├── main.jsx            # Entry point
└── index.css           # Styles
```

## Redux State Shape
```javascript
{
  app: {
    selectedCity: string,
    selectedRoadType: string,
    minLanes: number,
    sidebarCollapsed: boolean,
    mapProvider: 'leaflet' | 'arcgis',
    analysisResults: object | null,
    selectedRoad: object | null
  },
  burgerApi: { /* RTK Query cache */ }
}
```

## API Endpoints
```javascript
GET  /api/health                 // Health check
GET  /api/analysis/filters       // Get filter options
POST /api/analysis               // Analyze roads
     Body: { city?, roadType?, minLanes? }
```

## Key Components

### Sidebar.jsx
- Handles filters and results
- Manages user interactions
- Displays ranked roads

### LeafletMap.jsx
- OpenStreetMap visualization
- Lightweight and fast
- React-Leaflet based

### ArcGISMap.jsx
- Esri basemap visualization
- Advanced GIS features
- Direct ArcGIS SDK

## Common Tasks

### Add a New Filter
1. Add state to `appSlice.js`
2. Add UI control in `Sidebar.jsx`
3. Include in API call payload

### Modify Map Styling
1. Edit color functions in map components
2. Adjust line weights/opacity
3. Update CSS variables

### Change API Endpoint
1. Update `VITE_API_BASE_URL` in `.env`
2. Or modify `burgerApi.js`

### Add New API Call
1. Add endpoint to `burgerApi.js`
2. Use generated hook in component
3. Handle loading/error states

## Color Palette
```css
--primary-color: #d32f2f    (Red)
--secondary-color: #ffc107  (Gold)
--background: #f5f5f5       (Light Gray)
--surface: #ffffff          (White)
```

## Traffic Colors
```javascript
>= 80%: #d32f2f  (Red)
>= 60%: #f57c00  (Orange)
>= 40%: #fbc02d  (Yellow)
>= 20%: #7cb342  (Green)
<  20%: #9e9e9e  (Gray)
```

## Useful Selectors
```javascript
// Get current filters
const { selectedCity, selectedRoadType, minLanes } = 
  useSelector(state => state.app);

// Get analysis results
const { analysisResults } = 
  useSelector(state => state.app);

// Get selected road
const { selectedRoad } = 
  useSelector(state => state.app);
```

## Common Actions
```javascript
import { 
  setSelectedCity,
  setSelectedRoadType,
  setMinLanes,
  toggleSidebar,
  setMapProvider,
  resetFilters
} from './store/appSlice';

dispatch(setSelectedCity('Shah Alam'));
dispatch(toggleSidebar());
dispatch(resetFilters());
```

## RTK Query Hooks
```javascript
// Get filter options
const { data, isLoading, error } = useGetFiltersQuery();

// Run analysis
const [analyzeRoads, { isLoading }] = useAnalyzeRoadsMutation();
const result = await analyzeRoads({ city: 'Klang' });
```

## Browser Console Debugging
```javascript
// Check Redux state
store.getState()

// Check API cache
store.getState().burgerApi

// Force refetch
burgerApi.util.invalidateTags()
```

## Troubleshooting Quick Fixes

### Backend Connection Failed
```bash
# Check backend is running
curl http://localhost:5000/api/health

# Check CORS enabled on backend
# Verify .env file has correct URL
```

### Map Not Loading
```javascript
// Check browser console for errors
// Verify internet connection
// Try switching map providers
// Clear cache: Ctrl+Shift+R
```

### State Not Updating
```javascript
// Check Redux DevTools
// Verify action dispatched
// Check reducer logic
// Ensure not mutating state
```

## Performance Tips
- Use Redux DevTools to monitor state
- Check Network tab for API calls
- Use React DevTools Profiler
- Monitor bundle size with `npm run build`

## File Locations (Quick Find)
```
Config:          vite.config.js
Styles:          src/index.css
Redux Store:     src/store/index.js
API Service:     src/services/burgerApi.js
Main App:        src/App.jsx
Entry:           src/main.jsx
```

## Dependencies (Key Packages)
```json
{
  "react": "^18.2.0",
  "react-redux": "^9.0.4",
  "@reduxjs/toolkit": "^2.0.1",
  "leaflet": "^1.9.4",
  "react-leaflet": "^4.2.1",
  "@arcgis/core": "^4.30.0"
}
```

## Port Configuration
```javascript
// Frontend: localhost:3000 (Vite)
// Backend:  localhost:5000 (.NET)
// Change in: vite.config.js (server.port)
```

## Git Workflow
```bash
# Check status
git status

# Add files
git add .

# Commit
git commit -m "feat: your message"

# Push
git push origin main
```

## Documentation Files
- `README.md` - Main documentation
- `QUICKSTART.md` - Getting started guide
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- `SCREENSHOTS_GUIDE.md` - Demo instructions
- `CHECKLIST.md` - Completion checklist
- `QUICKREF.md` - This file

## Support Resources
- React Docs: https://react.dev
- Redux Toolkit: https://redux-toolkit.js.org
- Leaflet: https://leafletjs.com
- ArcGIS: https://developers.arcgis.com
- Vite: https://vitejs.dev

## Keyboard Shortcuts (Browser)
```
F12         - DevTools
Ctrl+R      - Reload
Ctrl+Shift+R - Hard reload
Ctrl+Shift+I - Inspect element
```

## VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- ESLint
- Prettier
- Auto Rename Tag
- Path Intellisense

---

**Keep this file handy for quick reference! 📚**
