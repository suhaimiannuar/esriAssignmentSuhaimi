# 🍔 Best Burger Teramat Viral - Location Analysis System

A full-stack application for analyzing optimal burger outlet locations in Selangor, Malaysia based on road traffic data, traffic index, and accessibility metrics.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![.NET](https://img.shields.io/badge/.NET-8.0-512BD4.svg)
![React](https://img.shields.io/badge/React-18.2-61DAFB.svg)
![Status](https://img.shields.io/badge/status-production%20ready-success.svg)

---

## 📸 Application Preview

### Interactive Map Analysis
The application provides dual map providers (Leaflet and ArcGIS) with advanced visualization features:

- **Multiple Map Styles**: 6 different base map options (OpenStreetMap, Satellite, Dark Mode, Topographic)
- **Auto-Zoom**: Click any road to automatically zoom and highlight
- **Color-Coded Traffic**: Visual indicators showing traffic density
- **Interactive Filtering**: Real-time filtering by city, road type, and lanes
- **Top 10 Rankings**: Smart scoring algorithm ranks best locations

See `frontend/FrontendDocumentation/Screenshots/` for detailed screenshots.

---

## 🎯 Project Overview

This system helps determine the best locations for burger outlets by analyzing:

✅ **Traffic Volume**: Higher traffic = more potential customers  
✅ **Road Accessibility**: Number of lanes and road type  
✅ **Geographic Coverage**: Analysis across multiple cities in Selangor  
✅ **Smart Scoring**: Weighted algorithm combining traffic (60%), lanes (20%), and road type (20%)

### Key Features

- 🗺️ **Dual Map Visualization**: Leaflet (lightweight, multiple styles) and ArcGIS (professional GIS features)
- 📊 **Real-time Analysis**: Filter and analyze roads dynamically
- 🎨 **Interactive UI**: Full-screen maps with collapsible sidebar
- ⚡ **Performance**: Optimized with Redux Toolkit and RTK Query
- 🔄 **State Management**: Centralized state with predictable updates
- 📱 **Responsive Design**: Works on desktop and tablet devices

---

## 🏗️ Architecture

```
esri_assignment/
├── backend/                    # .NET 8 Web API
│   ├── Controllers/           # API endpoints
│   ├── Services/              # Business logic
│   ├── Models/                # Data models
│   ├── Data/                  # Mock datasets (CSV/GeoJSON)
│   └── Documentation/         # API documentation
│
├── frontend/                   # React + Vite application
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # RTK Query API
│   │   ├── store/            # Redux store & slices
│   │   └── assets/           # Static assets
│   └── FrontendDocumentation/ # Screenshots & guides
│
└── README.md                   # This file
```

### Technology Stack

#### Backend (.NET 8)
- **Framework**: ASP.NET Core Web API
- **Data Format**: GeoJSON + CSV
- **Libraries**: 
  - CsvHelper (CSV parsing)
  - NetTopologySuite (Geometry handling)
  - Swashbuckle (Swagger/OpenAPI)

#### Frontend (React 18)
- **Framework**: React 18.2
- **Build Tool**: Vite 5.0
- **State Management**: Redux Toolkit 2.0
- **API Client**: RTK Query
- **Maps**: 
  - Leaflet 1.9.4 + React-Leaflet 4.2.1
  - ArcGIS Maps SDK 4.30.0
- **Styling**: CSS3 with CSS Variables

---

## 🚀 Quick Start

### Prerequisites

- **Backend**: [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- **Frontend**: Node.js v18+ and npm
- **OS**: macOS, Linux, or Windows

### 1. Clone the Repository

```bash
git clone https://github.com/suhaimiannuar/esriAssignmentSuhaimi.git
cd esriAssignmentSuhaimi
```

### 2. Start the Backend (Terminal 1)

```bash
cd backend
dotnet restore
dotnet build
dotnet run
```

✅ Backend will run at: `http://localhost:5000`  
✅ Swagger UI available at: `http://localhost:5000/swagger`

### 3. Start the Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend will run at: `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/swagger

---

## 📡 API Documentation

### Backend Endpoints

#### 1. Health Check
```http
GET /api/health
```
Returns API status and version information.

#### 2. Get Filter Options
```http
GET /api/analysis/filters
```
Returns available cities, road types, and maximum lanes.

#### 3. Analyze Roads
```http
POST /api/analysis
Content-Type: application/json

{
  "city": "Shah Alam",
  "roadType": "primary",
  "minLanes": 3
}
```
Returns top 10 road segments with scores and recommendations.

**Scoring Algorithm:**
```
Score = (Traffic Index × 0.6) + (Normalized Lanes × 0.2) + (Road Type Score × 0.2)
```

- **Expressway**: 1.0
- **Primary**: 0.7
- **Secondary**: 0.4

For detailed API documentation, see `backend/README.md` or visit the Swagger UI.

---

## 🗺️ Map Features

### Leaflet Map
- **6 Base Map Styles**:
  - OpenStreetMap (default)
  - OpenStreetMap HOT
  - Esri World Imagery (Satellite)
  - CartoDB Positron (Light)
  - CartoDB Dark Matter (Dark)
  - OpenTopoMap (Topographic)
- **Layer Control**: Easy switching between styles
- **Hover Tooltips**: Quick road information on hover
- **Lightweight**: Fast loading and rendering

### ArcGIS Map
- **Professional Basemap**: Esri's high-quality maps
- **Click Popups**: Detailed information on click
- **Advanced GIS**: Enterprise-level mapping features
- **Smooth Animations**: Professional zoom and pan

### Shared Features
- ✅ Auto-zoom to selected roads
- ✅ Color-coded by traffic index
- ✅ Interactive selection and highlighting
- ✅ Full-screen capability
- ✅ Responsive design

---

## 🎨 User Interface

### Sidebar Controls
- **Map Provider Toggle**: Switch between Leaflet and ArcGIS
- **City Filter**: Select from 10 cities in Selangor
- **Road Type Filter**: Expressway, Primary, or Secondary
- **Lanes Filter**: Minimum number of lanes (1-6)
- **Analyze Button**: Trigger analysis with current filters
- **Reset Button**: Clear all filters
- **Collapse Button**: Maximize map viewing area

### Results Display
- **Top 10 List**: Ranked by score
- **Color Indicators**: 
  - 🔴 Red: Extremely high traffic (≥0.8)
  - 🟠 Orange: High traffic (≥0.6)
  - 🟡 Yellow: Moderate traffic (≥0.4)
  - 🟢 Green: Steady traffic (<0.4)
- **Road Details**: Name, city, type, lanes, speed, direction
- **Click to Zoom**: Interactive selection

---

## 📦 Installation & Setup

### Detailed Backend Setup

```bash
cd backend

# Restore NuGet packages
dotnet restore

# Build the project
dotnet build

# Run the API
dotnet run

# Or run with watch mode (auto-restart on changes)
dotnet watch run
```

**Testing the API:**
```bash
# Health check
curl http://localhost:5000/api/health

# Get filters
curl http://localhost:5000/api/analysis/filters

# Analyze all roads
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Detailed Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Or use the provided start script
./start.sh
```

The start script (`start.sh`) automatically:
- Checks Node.js and npm installation
- Verifies backend API connectivity
- Starts the development server with proper configuration

---

## 🧪 Testing

### Backend Testing

```bash
cd backend

# Test health endpoint
curl http://localhost:5000/api/health

# Test with filters
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"city":"Klang","roadType":"expressway","minLanes":4}'

# Or use the test script
./test-api.sh
```

### Frontend Testing

1. Start the backend API
2. Start the frontend dev server
3. Open browser to http://localhost:3000
4. Test features:
   - Toggle between Leaflet and ArcGIS
   - Apply filters and analyze
   - Click roads to zoom
   - Switch map styles (Leaflet only)
   - Collapse/expand sidebar

---

## 📊 Data Sources

### Mock Datasets

The application uses mock data representing Selangor roads:

- **Format**: GeoJSON with LineString geometries
- **Coverage**: 10 cities in Selangor
- **Road Types**: Expressway, Primary, Secondary
- **Attributes**: Name, lanes, speed, traffic index, direction

**Cities Covered:**
- Cyberjaya
- Kajang
- Klang
- Petaling Jaya
- Puchong
- Sepang
- Shah Alam
- Subang Jaya
- Sungai Buloh
- USJ

**Datasets:**
- `backend/Data/selangor_roads_mock.geojson` (40 road segments)
- `backend/Data/selangor_roads_mock.csv` (same data in CSV format)

---

## 🔧 Configuration

### Backend Configuration

**appsettings.json:**
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

**CORS Configuration:**
The API allows requests from:
- http://localhost:3000 (React default)
- http://localhost:5173 (Vite default)

### Frontend Configuration

**.env:**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Change this if your backend runs on a different port or domain.

---

## 📚 Documentation

### Backend Documentation
- `backend/README.md` - Comprehensive backend guide
- `backend/Documentation/API_EXAMPLES.md` - API usage examples
- `backend/Documentation/SCORING_ALGORITHM.md` - Detailed scoring logic
- `backend/Documentation/DEPLOYMENT.md` - Production deployment guide

### Frontend Documentation
- `frontend/README.md` - Frontend setup and features
- `frontend/FrontendDocumentation/QUICKSTART.md` - Quick reference
- `frontend/FrontendDocumentation/IMPLEMENTATION_SUMMARY.md` - Technical details
- `frontend/FrontendDocumentation/CHECKLIST.md` - Feature checklist
- `frontend/FrontendDocumentation/Screenshots/` - Application screenshots

---

## 🐛 Troubleshooting

### Backend Issues

**Port 5000 Already in Use:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

**Data File Not Found:**
- Ensure `backend/Data/selangor_roads_mock.geojson` exists
- Check file permissions

### Frontend Issues

**Backend Connection Failed:**
- Verify backend is running at http://localhost:5000
- Check CORS configuration in backend
- Verify `.env` file has correct `VITE_API_BASE_URL`

**Map Not Displaying:**
- Check browser console for errors
- Ensure map libraries are installed: `npm install`
- Clear browser cache and restart dev server

**Dependencies Installation Failed:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Deployment

### Backend Deployment

```bash
cd backend

# Publish for production
dotnet publish -c Release -o ./publish

# The published files will be in ./publish directory
```

**Production Considerations:**
- Enable HTTPS with SSL certificates
- Configure proper CORS origins
- Use environment variables for configuration
- Consider database instead of file-based storage
- Implement rate limiting
- Add authentication/authorization

### Frontend Deployment

```bash
cd frontend

# Build for production
npm run build

# The build output will be in ./dist directory
```

**Deployment Options:**
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Configure in repository settings
- **AWS S3 + CloudFront**: Upload `dist` folder

**Environment Variables:**
Update `VITE_API_BASE_URL` to your production API URL.

---

## 📈 Future Enhancements

### Backend
- [ ] Database integration (PostgreSQL with PostGIS)
- [ ] Real-time traffic data from external APIs
- [ ] User authentication and saved searches
- [ ] Export reports to PDF
- [ ] Batch analysis support
- [ ] Webhook notifications
- [ ] Advanced caching with Redis

### Frontend
- [ ] Mobile responsive design
- [ ] Save favorite locations
- [ ] Compare multiple analyses
- [ ] Export results to CSV/Excel
- [ ] Print-friendly reports
- [ ] User preferences and themes
- [ ] Offline mode support
- [ ] Progressive Web App (PWA)

---

## 🤝 Contributing

This is an assignment project, but feedback is welcome!

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

---

## 📝 Project Timeline

- **Phase 1**: Backend API development (.NET 8, GeoJSON data)
- **Phase 2**: Frontend React app with basic features
- **Phase 3**: Map integration (Leaflet + ArcGIS)
- **Phase 4**: UI/UX enhancements and bug fixes
- **Phase 5**: Documentation and deployment preparation

---

## 🎓 Learning Outcomes

This project demonstrates:

✅ Full-stack development (.NET + React)  
✅ RESTful API design and implementation  
✅ State management with Redux Toolkit  
✅ Map visualization with multiple providers  
✅ GeoJSON data handling  
✅ Responsive UI design  
✅ API integration with RTK Query  
✅ Modern build tools (Vite)  
✅ Clean code architecture  
✅ Comprehensive documentation  

---

## 📄 License

This project is created as part of a take-home assignment for Esri.

---

## 👤 Author

**Suhaimi Annuar**

- GitHub: [@suhaimiannuar](https://github.com/suhaimiannuar)
- Repository: [esriAssignmentSuhaimi](https://github.com/suhaimiannuar/esriAssignmentSuhaimi.git)

---

## 🙏 Acknowledgments

- **Esri**: For the assignment and GIS inspiration
- **OpenStreetMap**: For map data
- **React Team**: For the excellent framework
- **Microsoft**: For .NET platform

---

## 📞 Support

For questions or issues:

1. Check the documentation in `backend/README.md` and `frontend/README.md`
2. Review troubleshooting section above
3. Check the API documentation at http://localhost:5000/swagger
4. Contact the development team

---

## ⚡ Quick Commands Reference

### Backend
```bash
cd backend
dotnet restore          # Restore packages
dotnet build           # Build project
dotnet run             # Run API
dotnet watch run       # Run with auto-reload
./test-api.sh          # Test API endpoints
```

### Frontend
```bash
cd frontend
npm install            # Install dependencies
npm run dev            # Start dev server
npm run build          # Build for production
npm run preview        # Preview production build
./start.sh             # Quick start script
```

---

## 🎯 Assignment Requirements Met

✅ Backend API with .NET 8  
✅ Frontend with React 18  
✅ Map visualization (Leaflet + ArcGIS)  
✅ GeoJSON data handling  
✅ Filtering and analysis logic  
✅ Responsive UI design  
✅ Comprehensive documentation  
✅ Clean code structure  
✅ Working demo  
✅ Ready for deployment  

---

**Built with ❤️ for the Best Burger Teramat Viral assignment**
