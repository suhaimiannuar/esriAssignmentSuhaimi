# Quick Start Guide

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js v18+ installed (`node --version`)
- ✅ npm installed (`npm --version`)
- ✅ Backend API running at http://localhost:5000

## Step-by-Step Setup

### 1. Install Dependencies (if not done)
```bash
npm install
```

### 2. Verify Environment Configuration
Check that `.env` file exists and contains:
```
VITE_API_BASE_URL=http://localhost:5000
```

### 3. Start Backend API
In a separate terminal, ensure your backend is running:
```bash
# Navigate to backend directory and run
dotnet run
```

Verify backend is running:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "message": "Best Burger Teramat Viral API is running"
}
```

### 4. Start Frontend Development Server
```bash
npm run dev
```

The application will:
- Start on port 3000
- Automatically open in your browser
- Show at: http://localhost:3000

## Usage Guide

### First Time Using the App

1. **Map Provider Selection** (Top of sidebar)
   - Click "Leaflet" for OpenStreetMap-based map
   - Click "ArcGIS" for Esri-based map
   - Both work equally well, choose your preference!

2. **Apply Filters** (Optional)
   - **City**: Select specific city or "All Cities"
   - **Road Type**: Choose expressway, primary, or secondary
   - **Minimum Lanes**: Drag slider (1-6 lanes)

3. **Run Analysis**
   - Click the red "ANALYZE" button
   - Wait 1-2 seconds for results
   - Top 10 roads will appear below

4. **Explore Results**
   - Scroll through the ranked list
   - Click any road card to highlight it on the map
   - Roads are color-coded by traffic:
     - 🔴 Red = Very high traffic (best for business!)
     - 🟠 Orange = High traffic
     - 🟡 Yellow = Moderate traffic
     - 🟢 Green = Low traffic
     - ⚪ Gray = Very low traffic

5. **Sidebar Controls**
   - Click the arrow (◀) button to collapse sidebar
   - Get more map viewing space
   - Click again (▶) to expand

6. **Reset**
   - Click "RESET" to clear filters and results
   - Start fresh analysis

## Example Workflows

### Find Best Location in Shah Alam
1. Set City: "Shah Alam"
2. Leave other filters at defaults
3. Click "ANALYZE"
4. View top roads in Shah Alam

### Find Expressways with 4+ Lanes
1. Set Road Type: "expressway"
2. Set Minimum Lanes: 4
3. Click "ANALYZE"
4. See only expressways with 4 or more lanes

### Compare Map Providers
1. Run any analysis with Leaflet
2. Switch to ArcGIS (top of sidebar)
3. Notice different map styles and features
4. Both show the same road data

## Troubleshooting

### "Network Error" or No Results
**Problem**: Frontend can't connect to backend

**Solutions**:
1. Check backend is running: `curl http://localhost:5000/api/health`
2. Verify `.env` has correct URL
3. Check for firewall/antivirus blocking

### Map Doesn't Load
**Problem**: White screen where map should be

**Solutions**:
1. Check browser console (F12) for errors
2. Verify internet connection (maps need external tiles)
3. Try switching map providers
4. Clear browser cache and reload

### Sidebar Won't Collapse
**Problem**: Arrow button doesn't work

**Solutions**:
1. Check browser console for JavaScript errors
2. Try refreshing the page (Ctrl+R or Cmd+R)
3. Clear browser cache

### No Roads Showing After Analysis
**Problem**: Analysis completes but map is empty

**Solutions**:
1. Check if results show in sidebar (scroll down)
2. Try resetting filters (filters might be too restrictive)
3. Switch map providers
4. Check backend data loaded correctly

## Keyboard Shortcuts

- **F12**: Open browser DevTools (for debugging)
- **Ctrl/Cmd + R**: Reload page
- **Ctrl/Cmd + Shift + R**: Hard reload (clear cache)
- **Ctrl/Cmd + +/-**: Zoom in/out on map

## Browser Compatibility

Tested and working on:
- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)

## Performance Tips

- **Slow Analysis**: Backend may be loading data first time (normal)
- **Laggy Map**: Try switching to the other map provider
- **Memory Usage**: Refresh page if app feels slow after many analyses

## Additional Resources

- **Backend Docs**: See `BackendDocumentation/` folder
- **API Examples**: `BackendDocumentation/API_EXAMPLES.md`
- **Scoring Info**: `BackendDocumentation/SCORING_ALGORITHM.md`
- **Full README**: See `README.md`

## Getting Help

If issues persist:
1. Check browser console (F12) for errors
2. Check backend terminal for error logs
3. Verify all prerequisites are met
4. Try the example workflows above

---

**Happy Location Hunting! 🍔🗺️**
