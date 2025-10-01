# API Usage Examples

## Quick Start

Make sure the API is running:
```bash
dotnet run
```

API will be available at: `http://localhost:5000`

---

## Example 1: Health Check

**Request:**
```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "healthy",
  "message": "Best Burger Teramat Viral API is running",
  "timestamp": "2025-10-02T10:30:00.123456Z",
  "version": "1.0.0"
}
```

---

## Example 2: Get All Filter Options

**Request:**
```bash
curl http://localhost:5000/api/analysis/filters
```

**Response:**
```json
{
  "cities": [
    "Batu Caves",
    "Cyberjaya",
    "Gombak",
    "Kajang",
    "Klang",
    "Petaling Jaya",
    "Puchong",
    "Rawang",
    "Sepang",
    "Shah Alam",
    "Subang Jaya"
  ],
  "roadTypes": [
    "expressway",
    "primary",
    "secondary"
  ],
  "maxLanes": 6
}
```

---

## Example 3: Analyze All Roads (No Filters)

**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Response:** (Top 3 shown)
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
      "score": 0.94,
      "reason": "Recommended due to extremely high traffic volume, excellent accessibility with 6 lanes, primary road providing good visibility, strategic location in Subang Jaya.",
      "geometry": {
        "type": "LineString",
        "coordinates": [[101.586, 3.074], [101.587, 3.072]]
      }
    },
    {
      "rank": 2,
      "id": "rd_025",
      "roadName": "GCE",
      "city": "Gombak",
      "roadType": "primary",
      "lanes": 6,
      "speedKph": 60,
      "trafficIndex": 0.91,
      "direction": "two_way",
      "score": 0.886,
      "reason": "Recommended due to extremely high traffic volume, excellent accessibility with 6 lanes, primary road providing good visibility, strategic location in Gombak.",
      "geometry": { ... }
    }
  ],
  "totalRoadsAnalyzed": 39,
  "appliedFilters": {
    "city": null,
    "roadType": null,
    "minLanes": null
  }
}
```

---

## Example 4: Filter by City

**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"city": "Klang"}'
```

**Response:**
```json
{
  "topRoads": [
    {
      "rank": 1,
      "id": "rd_012",
      "roadName": "KESAS",
      "city": "Klang",
      "roadType": "secondary",
      "lanes": 6,
      "speedKph": 90,
      "trafficIndex": 1.0,
      "score": 0.88,
      "reason": "Recommended due to extremely high traffic volume...",
      "geometry": { ... }
    }
  ],
  "totalRoadsAnalyzed": 3,
  "appliedFilters": {
    "city": "Klang",
    "roadType": null,
    "minLanes": null
  }
}
```

---

## Example 5: Filter by Road Type

**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"roadType": "expressway"}'
```

**Response:**
```json
{
  "topRoads": [
    {
      "rank": 1,
      "roadName": "KESAS",
      "city": "Klang",
      "roadType": "expressway",
      "lanes": 4,
      "trafficIndex": 0.83,
      "score": 0.8313,
      ...
    }
  ],
  "totalRoadsAnalyzed": 14,
  "appliedFilters": {
    "roadType": "expressway"
  }
}
```

---

## Example 6: Filter by Minimum Lanes

**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"minLanes": 4}'
```

**Response:**
```json
{
  "topRoads": [
    {
      "rank": 1,
      "lanes": 6,
      "trafficIndex": 1.0,
      "score": 0.94,
      ...
    }
  ],
  "totalRoadsAnalyzed": 20,
  "appliedFilters": {
    "minLanes": 4
  }
}
```

---

## Example 7: Combined Filters

**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{
    "city": "Petaling Jaya",
    "roadType": "primary",
    "minLanes": 2
  }'
```

**Response:**
```json
{
  "topRoads": [
    {
      "rank": 1,
      "id": "rd_006",
      "roadName": "LDP",
      "city": "Petaling Jaya",
      "roadType": "primary",
      "lanes": 4,
      "speedKph": 80,
      "trafficIndex": 0.75,
      "score": 0.81,
      "reason": "Recommended due to high traffic volume...",
      "geometry": { ... }
    }
  ],
  "totalRoadsAnalyzed": 2,
  "appliedFilters": {
    "city": "Petaling Jaya",
    "roadType": "primary",
    "minLanes": 2
  }
}
```

---

## Example 8: No Results Found

**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{
    "city": "NonExistentCity",
    "minLanes": 10
  }'
```

**Response:**
```json
{
  "topRoads": [],
  "totalRoadsAnalyzed": 0,
  "appliedFilters": {
    "city": "NonExistentCity",
    "roadType": null,
    "minLanes": 10
  },
  "message": "No roads found matching the specified criteria"
}
```

---

## JavaScript/Fetch Example

```javascript
// Analyze with filters
const response = await fetch('http://localhost:5000/api/analysis', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    city: 'Shah Alam',
    roadType: 'expressway',
    minLanes: 3
  })
});

const data = await response.json();
console.log('Top road:', data.topRoads[0]);
```

---

## React/RTK Query Example

```javascript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const burgerApi = createApi({
  reducerPath: 'burgerApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000/api/' }),
  endpoints: (builder) => ({
    analyzeRoads: builder.mutation({
      query: (filters) => ({
        url: 'analysis',
        method: 'POST',
        body: filters,
      }),
    }),
    getFilters: builder.query({
      query: () => 'analysis/filters',
    }),
    checkHealth: builder.query({
      query: () => 'health',
    }),
  }),
});

export const { 
  useAnalyzeRoadsMutation, 
  useGetFiltersQuery,
  useCheckHealthQuery 
} = burgerApi;
```

---

## Python Example

```python
import requests
import json

# Analyze roads
url = "http://localhost:5000/api/analysis"
payload = {
    "city": "Klang",
    "roadType": "expressway",
    "minLanes": 4
}
headers = {"Content-Type": "application/json"}

response = requests.post(url, json=payload, headers=headers)
data = response.json()

print(f"Total roads analyzed: {data['totalRoadsAnalyzed']}")
for road in data['topRoads']:
    print(f"{road['rank']}. {road['roadName']} - Score: {road['score']}")
```

---

## Postman Collection

### Import this into Postman:

```json
{
  "info": {
    "name": "Best Burger Teramat Viral API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:5000/api/health"
      }
    },
    {
      "name": "Get Filters",
      "request": {
        "method": "GET",
        "url": "http://localhost:5000/api/analysis/filters"
      }
    },
    {
      "name": "Analyze All Roads",
      "request": {
        "method": "POST",
        "url": "http://localhost:5000/api/analysis",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{}"
        }
      }
    },
    {
      "name": "Analyze with Filters",
      "request": {
        "method": "POST",
        "url": "http://localhost:5000/api/analysis",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"city\": \"Klang\",\n  \"roadType\": \"expressway\",\n  \"minLanes\": 4\n}"
        }
      }
    }
  ]
}
```

---

## Error Responses

### Invalid Lane Number
**Request:**
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"minLanes": 15}'
```

**Response:** (400 Bad Request)
```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "MinLanes": [
      "The field MinLanes must be between 1 and 10."
    ]
  }
}
```

### Server Error
**Response:** (500 Internal Server Error)
```json
{
  "error": "An error occurred while processing your request",
  "message": "Detailed error message"
}
```

---

## Testing with HTTPie

If you have HTTPie installed:

```bash
# Health check
http GET localhost:5000/api/health

# Get filters
http GET localhost:5000/api/analysis/filters

# Analyze with filters
http POST localhost:5000/api/analysis \
  city="Klang" \
  roadType="expressway" \
  minLanes:=4
```

---

## Swagger UI

Access interactive API documentation:
```
http://localhost:5000/swagger
```

This provides:
- Interactive API testing
- Request/response schemas
- Model definitions
- Try it out functionality
