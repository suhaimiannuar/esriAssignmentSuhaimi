# Best Burger Teramat Viral - Frontend

A React-based frontend application for analyzing optimal burger joint locations in Selangor based on road traffic data.

## 📸 Screenshots

### Leaflet Map with Multiple Styles
![Leaflet Map](FrontendDocumentation/Screenshots/Leaflet_mapbase.png)
*Leaflet map provider showing layer control with 6 different base map options including OpenStreetMap, Satellite, Dark Mode, and Topographic views*

---

### Auto-Zoom Feature - Leaflet
![Leaflet Zoomed](FrontendDocumentation/Screenshots/Leaflet_zoomed.png)
*Click any road from the results list to automatically zoom to its location. Road is highlighted with increased visibility while others fade. Leaflet implementation with smooth animation.*

---

### Auto-Zoom Feature - ArcGIS
![ArcGIS Zoomed](FrontendDocumentation/Screenshots/Arcgis_zoomed.png)
*Same auto-zoom feature using ArcGIS Maps SDK. Selected road is highlighted with thicker line and full opacity. Switch between map providers seamlessly.*

---

### Key Features Shown
- ✅ **Dual Map Providers**: Switch between Leaflet and ArcGIS
- ✅ **Auto-Zoom**: Click roads to zoom automatically
- ✅ **Layer Control**: 6 different map styles (Leaflet)
- ✅ **Interactive Selection**: Selected roads highlighted
- ✅ **Top 10 Rankings**: Sidebar shows ranked results
- ✅ **Collapsible Sidebar**: Full-screen map capability
- ✅ **Filter Controls**: City, road type, and lanes filters
- ✅ **Traffic Color Coding**: Visual indicators based on traffic index

---

### 🗺️ Map Provider Comparison

| Feature | Leaflet | ArcGIS |
|---------|---------|--------|
| **Base Map Styles** | 6 options (OSM, Satellite, Dark Mode, etc.) | Professional Esri basemaps |
| **Layer Control** | Built-in layer switcher | Single basemap |
| **Performance** | Lightweight, fast | Feature-rich, powerful |
| **Best For** | Quick visualization, multiple styles | Professional GIS features |
| **Auto-Zoom** | ✅ Smooth bounds fitting | ✅ Smooth animation |
| **Popups/Tooltips** | Hover tooltips | Click popups |

Both map providers support all core features including road visualization, color coding, and interactive selection!

---

## 🎯 Features

- **Dual Map Providers**: Switch between Leaflet and ArcGIS maps for visualization
- **Full-Screen Map**: Immersive map experience covering the entire viewport
- **Collapsible Sidebar**: Space-efficient filter controls with collapse/expand functionality
- **Redux Toolkit State Management**: Centralized state management with Redux Toolkit
- **RTK Query API Integration**: Efficient data fetching and caching with RTK Query
- **Interactive Filtering**: Filter by city, road type, and minimum lanes
- **Top 10 Rankings**: View the best road locations ranked by a sophisticated scoring algorithm
- **Visual Traffic Indicators**: Color-coded roads based on traffic index
- **Detailed Road Information**: View comprehensive details for each road segment

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **API Client**: RTK Query
- **Map Libraries**: 
  - Leaflet + React-Leaflet
  - ArcGIS Maps SDK for JavaScript
- **Styling**: CSS3 with CSS Variables

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000` (see BackendDocumentation)

## 🚀 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` if your backend runs on a different URL:
   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   - The app will automatically open at `http://localhost:3000`
   - If not, navigate to `http://localhost:3000` manually

## 📖 Usage

### Basic Workflow

1. **Select Map Provider**:
   - Choose between **Leaflet** (OpenStreetMap-based) or **ArcGIS** (Esri-based)
   - Toggle buttons are at the top of the sidebar

2. **Apply Filters** (Optional):
   - **City**: Select a specific city in Selangor or leave as "All Cities"
   - **Road Type**: Choose expressway, primary, or secondary roads
   - **Minimum Lanes**: Use the slider to set the minimum number of lanes (1-6)

3. **Analyze**:
   - Click the **"Analyze"** button to fetch results
   - The system will query the backend and display the top 10 road locations

4. **View Results**:
   - Results appear in the sidebar, ranked by score
   - Each card shows:
     - Rank number
     - Road name
     - City and road type
     - Number of lanes
     - Traffic index (color-coded badge)
     - Overall score
     - Recommendation reason
   - Click on any road card to highlight it on the map

5. **Map Interaction**:
   - **Zoom**: Use mouse wheel or zoom controls
   - **Pan**: Click and drag the map
   - **Tooltips/Popups**: Hover over or click road segments for details
   - Roads are color-coded by traffic intensity:
     - 🔴 Red: Very high traffic (80-100%)
     - 🟠 Orange: High traffic (60-79%)
     - 🟡 Yellow: Moderate traffic (40-59%)
     - 🟢 Green: Low traffic (20-39%)
     - ⚪ Gray: Very low traffic (0-19%)

6. **Reset**:
   - Click **"Reset"** to clear all filters and results

7. **Collapse Sidebar**:
   - Click the arrow button on the sidebar edge to collapse/expand
   - Provides more space for map viewing

## 🏗️ Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── Sidebar.jsx    # Filter controls and results display
│   │   ├── LeafletMap.jsx # Leaflet map implementation
│   │   └── ArcGISMap.jsx  # ArcGIS map implementation
│   ├── services/          # API services
│   │   └── burgerApi.js   # RTK Query API definitions
│   ├── store/             # Redux store
│   │   ├── index.js       # Store configuration
│   │   └── appSlice.js    # Application state slice
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── BackendDocumentation/  # Backend API documentation
├── .env                   # Environment variables
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🔧 Configuration

### API Base URL

Update the API base URL in `.env`:
```env
VITE_API_BASE_URL=http://your-backend-url:port
```

### Map Configuration

Both map implementations use Selangor as the default center:
- **Coordinates**: 3.0738°N, 101.5183°E
- **Default Zoom**: 10

To change these, edit the respective map component files:
- `src/components/LeafletMap.jsx`
- `src/components/ArcGISMap.jsx`

## 📊 API Integration

The frontend integrates with the following backend endpoints:

### GET `/api/health`
Health check endpoint to verify backend connectivity.

### GET `/api/analysis/filters`
Fetches available filter options:
- List of cities
- List of road types
- Maximum lanes value

### POST `/api/analysis`
Analyzes roads based on filters and returns top 10 results.

**Request Body**:
```json
{
  "city": "Shah Alam",        // Optional
  "roadType": "expressway",   // Optional
  "minLanes": 4               // Optional
}
```

**Response**:
```json
{
  "topRoads": [...],
  "totalRoadsAnalyzed": 39,
  "appliedFilters": {...}
}
```

## 🎨 Styling

The application uses CSS3 with modern features:
- **CSS Variables**: For consistent theming
- **Flexbox**: For responsive layouts
- **Transitions**: For smooth animations
- **Custom Scrollbars**: For better UX

Color scheme:
- Primary: `#d32f2f` (Red - burger theme)
- Secondary: `#ffc107` (Gold)
- Background: `#f5f5f5` (Light gray)

## 🧪 Testing

To test the application:

1. **Ensure backend is running**:
   ```bash
   # In backend directory
   dotnet run
   ```

2. **Start frontend**:
   ```bash
   npm run dev
   ```

3. **Test scenarios**:
   - ✅ Load without filters (all roads)
   - ✅ Filter by city only
   - ✅ Filter by road type only
   - ✅ Filter by minimum lanes only
   - ✅ Combine multiple filters
   - ✅ Switch between map providers
   - ✅ Collapse/expand sidebar
   - ✅ Click on road cards to highlight
   - ✅ Reset filters

## 📦 Build for Production

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Preview production build**:
   ```bash
   npm run preview
   ```

3. **Deploy**:
   - The `dist/` folder contains the production-ready files
   - Deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.)

## 🐛 Troubleshooting

### Map doesn't load
- Check browser console for errors
- Ensure Leaflet/ArcGIS CSS is loaded in `index.html`
- Verify internet connection (maps require external tiles)

### API connection fails
- Verify backend is running at `http://localhost:5000`
- Check `.env` file has correct `VITE_API_BASE_URL`
- Ensure CORS is enabled on the backend
- Check browser console for CORS errors

### No results after clicking Analyze
- Open browser DevTools Network tab
- Check if `/api/analysis` request succeeds
- Verify response contains `topRoads` array
- Check backend logs for errors

### Sidebar won't collapse
- Check for JavaScript errors in console
- Verify Redux store is properly initialized
- Try refreshing the page

## 🚀 Future Enhancements

If more time were available, the following features could be added:

- **Advanced Filters**: Speed range, direction (one-way/two-way)
- **Heatmap View**: Traffic density visualization
- **Route Planning**: Calculate routes between locations
- **Export Results**: Download analysis as CSV/PDF
- **Save/Load Sessions**: Bookmark filter combinations
- **Mobile Optimization**: Better responsive design for tablets/phones
- **Dark Mode**: Alternative color scheme
- **Real-time Updates**: WebSocket integration for live data
- **Custom Scoring**: Allow users to adjust scoring weights
- **Multi-language Support**: i18n for Bahasa Malaysia/English

## 📄 License

This project is part of the Best Burger Teramat Viral assignment.

## 👥 Assignment Notes

**Time Spent**: ~1 hours

**Completed Features**:
- ✅ React frontend with Redux Toolkit
- ✅ RTK Query for API integration
- ✅ Full-screen map display
- ✅ Collapsible sidebar with filters
- ✅ Dual map provider support (Leaflet & ArcGIS)
- ✅ Top 10 road rankings display
- ✅ Interactive road selection
- ✅ Visual traffic indicators
- ✅ Responsive design
- ✅ Comprehensive documentation

**Technical Decisions**:
1. **Vite over CRA**: Faster build times and better dev experience
2. **RTK Query**: Simplified API calls with built-in caching
3. **CSS over CSS-in-JS**: Better performance and simpler debugging
4. **React-Leaflet**: Declarative React wrapper for Leaflet
5. **Direct ArcGIS SDK**: More control over ArcGIS features

## 📞 Support

For questions or issues related to this assignment, please refer to:
- Backend documentation in `BackendDocumentation/`
- API examples in `BackendDocumentation/API_EXAMPLES.md`
- Scoring algorithm in `BackendDocumentation/SCORING_ALGORITHM.md`
