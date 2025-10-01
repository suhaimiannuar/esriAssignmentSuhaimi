# Best Burger Teramat Viral - Backend API

A .NET 8 Web API for analyzing road traffic data in Selangor to determine optimal locations for burger outlets.

## 🚀 Features

- **Health Check Endpoint**: Monitor API status
- **Road Analysis**: Analyze roads based on traffic index, lanes, and road type
- **Smart Scoring System**: Weighted algorithm considering:
  - Traffic index (60%)
  - Number of lanes (20%)
  - Road type (20%)
- **Flexible Filtering**: Filter by city, road type, and minimum lanes
- **GeoJSON Support**: Full geometry data for map visualization
- **CORS Enabled**: Ready for frontend integration

## 📋 Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- A code editor (Visual Studio, VS Code, or Rider)

## 🛠️ Setup Instructions

### 1. Clone and Navigate

```bash
cd /Users/suhaimiannuar/Development/nginxdir/esri_assignment/backend
```

### 2. Restore Dependencies

```bash
dotnet restore
```

### 3. Build the Project

```bash
dotnet build
```

### 4. Run the API

```bash
dotnet run
```

The API will start at:
- HTTP: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/swagger`

## 📡 API Endpoints

### 1. Health Check

**GET** `/api/health`

Returns the API status.

**Response:**
```json
{
  "status": "healthy",
  "message": "Best Burger Teramat Viral API is running",
  "timestamp": "2025-10-02T10:30:00Z",
  "version": "1.0.0"
}
```

### 2. Analyze Roads

**POST** `/api/analysis`

Analyzes roads and returns top 10 candidates.

**Request Body:**
```json
{
  "city": "Shah Alam",
  "roadType": "primary",
  "minLanes": 3
}
```

All fields are optional. Omit filters to analyze all roads.

**Response:**
```json
{
  "topRoads": [
    {
      "rank": 1,
      "id": "rd_009",
      "roadName": "NKVE",
      "city": "Subang Jaya",
      "roadType": "primary",
      "lanes": 6,
      "speedKph": 70,
      "trafficIndex": 1.0,
      "direction": "one_way",
      "score": 0.8333,
      "reason": "Recommended due to extremely high traffic volume, excellent accessibility with 6 lanes, primary road providing good visibility, strategic location in Subang Jaya.",
      "geometry": { ... }
    }
  ],
  "totalRoadsAnalyzed": 40,
  "appliedFilters": { ... }
}
```

### 3. Get Filter Options

**GET** `/api/analysis/filters`

Returns available filter values.

**Response:**
```json
{
  "cities": ["Cyberjaya", "Kajang", "Klang", ...],
  "roadTypes": ["expressway", "primary", "secondary"],
  "maxLanes": 6
}
```

## 🏗️ Project Structure

```
backend/
├── Controllers/
│   ├── HealthController.cs      # Health check endpoint
│   └── AnalysisController.cs    # Road analysis endpoints
├── Models/
│   ├── RoadSegment.cs           # Road data model
│   ├── AnalysisRequest.cs       # Request DTO
│   └── AnalysisResponse.cs      # Response DTO
├── Services/
│   ├── IRoadDataService.cs      # Service interface
│   └── RoadDataService.cs       # Data loading and analysis logic
├── Data/
│   ├── selangor_roads_mock.csv     # CSV dataset
│   └── selangor_roads_mock.geojson # GeoJSON dataset
├── Program.cs                    # Application entry point
├── BurgerAnalysisApi.csproj     # Project file
└── README.md                     # This file
```

## 🧮 Scoring Algorithm

The scoring system uses a weighted approach:

```
Score = (Traffic_Index × 0.6) + (Normalized_Lanes × 0.2) + (Road_Type_Score × 0.2)
```

**Road Type Scores:**
- Expressway: 1.0
- Primary: 0.7
- Secondary: 0.4

**Traffic Index Interpretation:**
- ≥ 0.8: Extremely high traffic
- ≥ 0.6: High traffic
- ≥ 0.4: Moderate traffic
- < 0.4: Steady traffic

## 🧪 Testing the API

### Using cURL

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Analyze All Roads:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Analyze with Filters:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{
    "city": "Klang",
    "roadType": "expressway",
    "minLanes": 4
  }'
```

### Using Swagger UI

1. Navigate to `http://localhost:5000/swagger`
2. Expand endpoints and click "Try it out"
3. Enter parameters and execute

## 📦 Dependencies

- **CsvHelper** (30.0.1): CSV parsing
- **NetTopologySuite** (2.5.0): Geometry handling
- **NetTopologySuite.IO.GeoJSON** (4.0.0): GeoJSON support
- **Swashbuckle.AspNetCore** (6.5.0): Swagger/OpenAPI

## 🔧 Configuration

### CORS Settings

The API is configured to allow requests from:
- `http://localhost:3000` (React default)
- `http://localhost:5173` (Vite default)

To add more origins, edit `Program.cs`:

```csharp
policy.WithOrigins("http://localhost:3000", "http://localhost:5173", "http://your-frontend-url")
```

### Logging

Logging levels can be configured in `appsettings.json` and `appsettings.Development.json`.

## 🐛 Troubleshooting

**Issue: API won't start**
- Ensure .NET 8 SDK is installed: `dotnet --version`
- Check port 5000 is not in use

**Issue: No data returned**
- Verify `Data/selangor_roads_mock.geojson` exists
- Check file permissions
- Review logs for errors

**Issue: CORS errors**
- Ensure frontend URL is added to CORS policy
- Verify `UseCors` is called in `Program.cs`

## 🚀 Deployment

### Production Considerations

1. **Environment Variables**: Use for sensitive configuration
2. **HTTPS**: Enable SSL certificates for production
3. **Database**: Consider moving from file-based to database storage
4. **Caching**: Implement response caching for better performance
5. **Rate Limiting**: Add rate limiting to prevent abuse

### Publishing

```bash
dotnet publish -c Release -o ./publish
```

## 📝 Future Enhancements

- [ ] Add database support (PostgreSQL with PostGIS)
- [ ] Implement pagination for large datasets
- [ ] Add authentication and authorization
- [ ] Create additional scoring algorithms
- [ ] Add real-time traffic data integration
- [ ] Implement caching with Redis
- [ ] Add comprehensive unit and integration tests
- [ ] Support batch analysis requests
- [ ] Add export functionality (PDF reports)
- [ ] Implement webhook notifications

## 📄 License

This project is created as part of a take-home assignment.

## 👤 Author

Suhaimi Annuar

## 📞 Support

For questions or issues, please contact the development team.
