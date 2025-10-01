using BurgerAnalysisApi.Models;
using System.Globalization;
using System.Text.Json;
using CsvHelper;
using CsvHelper.Configuration;

namespace BurgerAnalysisApi.Services;

public class RoadDataService : IRoadDataService
{
    private readonly ILogger<RoadDataService> _logger;
    private List<RoadSegment>? _cachedRoadData;
    private readonly string _dataPath;

    public RoadDataService(ILogger<RoadDataService> logger, IConfiguration configuration)
    {
        _logger = logger;
        _dataPath = Path.Combine(Directory.GetCurrentDirectory(), "Data");
    }

    public async Task<List<RoadSegment>> LoadRoadDataAsync()
    {
        if (_cachedRoadData != null)
        {
            return _cachedRoadData;
        }

        try
        {
            _logger.LogInformation("Loading road data from GeoJSON...");
            var geoJsonPath = Path.Combine(_dataPath, "selangor_roads_mock.geojson");
            
            if (!File.Exists(geoJsonPath))
            {
                _logger.LogWarning("GeoJSON file not found, falling back to CSV");
                return await LoadFromCsvAsync();
            }

            var geoJsonContent = await File.ReadAllTextAsync(geoJsonPath);
            var geoJsonDoc = JsonDocument.Parse(geoJsonContent);
            
            var roadSegments = new List<RoadSegment>();
            var features = geoJsonDoc.RootElement.GetProperty("features");

            foreach (var feature in features.EnumerateArray())
            {
                var properties = feature.GetProperty("properties");
                var geometry = feature.GetProperty("geometry");

                var roadSegment = new RoadSegment
                {
                    Id = properties.GetProperty("id").GetString() ?? string.Empty,
                    RoadName = properties.GetProperty("road_name").GetString() ?? string.Empty,
                    City = properties.GetProperty("city").GetString() ?? string.Empty,
                    RoadType = properties.GetProperty("road_type").GetString() ?? string.Empty,
                    Lanes = properties.GetProperty("lanes").GetInt32(),
                    SpeedKph = properties.GetProperty("speed_kph").GetInt32(),
                    TrafficIndex = properties.GetProperty("traffic_index").GetDouble(),
                    Direction = properties.GetProperty("direction").GetString() ?? string.Empty,
                    Geometry = JsonSerializer.Deserialize<object>(geometry.GetRawText())
                };

                roadSegments.Add(roadSegment);
            }

            _cachedRoadData = roadSegments;
            _logger.LogInformation($"Successfully loaded {roadSegments.Count} road segments from GeoJSON");
            return roadSegments;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error loading road data from GeoJSON");
            throw;
        }
    }

    private async Task<List<RoadSegment>> LoadFromCsvAsync()
    {
        try
        {
            var csvPath = Path.Combine(_dataPath, "selangor_roads_mock.csv");
            
            if (!File.Exists(csvPath))
            {
                throw new FileNotFoundException("Road data file not found");
            }

            var config = new CsvConfiguration(CultureInfo.InvariantCulture)
            {
                HasHeaderRecord = true,
            };

            using var reader = new StreamReader(csvPath);
            using var csv = new CsvReader(reader, config);
            
            var records = await Task.Run(() => csv.GetRecords<RoadCsvRecord>().ToList());
            var roadSegments = records.Select(r => new RoadSegment
            {
                Id = r.Id,
                RoadName = r.RoadName,
                City = r.City,
                RoadType = r.RoadType,
                Lanes = r.Lanes,
                SpeedKph = r.SpeedKph,
                TrafficIndex = r.TrafficIndex,
                Direction = r.Direction
            }).ToList();

            _cachedRoadData = roadSegments;
            _logger.LogInformation($"Successfully loaded {roadSegments.Count} road segments from CSV");
            return roadSegments;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error loading road data from CSV");
            throw;
        }
    }

    public async Task<AnalysisResponse> AnalyzeRoadsAsync(AnalysisRequest request)
    {
        var roadData = await LoadRoadDataAsync();
        
        // Apply filters
        var filteredRoads = roadData.AsEnumerable();

        if (!string.IsNullOrWhiteSpace(request.City))
        {
            filteredRoads = filteredRoads.Where(r => 
                r.City.Equals(request.City, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(request.RoadType))
        {
            filteredRoads = filteredRoads.Where(r => 
                r.RoadType.Equals(request.RoadType, StringComparison.OrdinalIgnoreCase));
        }

        if (request.MinLanes.HasValue)
        {
            filteredRoads = filteredRoads.Where(r => r.Lanes >= request.MinLanes.Value);
        }

        var filteredList = filteredRoads.ToList();

        // Calculate scores and rank roads
        var rankedRoads = filteredList
            .Select(road => new RoadCandidate
            {
                Id = road.Id,
                RoadName = road.RoadName,
                City = road.City,
                RoadType = road.RoadType,
                Lanes = road.Lanes,
                SpeedKph = road.SpeedKph,
                TrafficIndex = road.TrafficIndex,
                Direction = road.Direction,
                Score = CalculateScore(road),
                Reason = GenerateReason(road),
                Geometry = road.Geometry
            })
            .OrderByDescending(r => r.Score)
            .Take(10)
            .ToList();

        // Assign ranks
        for (int i = 0; i < rankedRoads.Count; i++)
        {
            rankedRoads[i].Rank = i + 1;
        }

        return new AnalysisResponse
        {
            TopRoads = rankedRoads,
            TotalRoadsAnalyzed = filteredList.Count,
            AppliedFilters = request
        };
    }

    private double CalculateScore(RoadSegment road)
    {
        // Weighted scoring system:
        // Traffic Index: 60% (higher is better - more potential customers)
        // Lanes: 20% (more lanes = more accessible)
        // Road Type: 20% (expressway > primary > secondary)
        
        double score = road.TrafficIndex * 0.6;

        // Normalize lanes (1-6 lanes -> 0 to 1 scale)
        double laneScore = Math.Min(road.Lanes / 6.0, 1.0) * 0.2;
        score += laneScore;

        // Road type score
        double roadTypeScore = road.RoadType.ToLower() switch
        {
            "expressway" => 1.0,
            "primary" => 0.7,
            "secondary" => 0.4,
            _ => 0.2
        };
        score += roadTypeScore * 0.2;

        return Math.Round(score, 4);
    }

    private string GenerateReason(RoadSegment road)
    {
        var reasons = new List<string>();

        // Traffic assessment
        if (road.TrafficIndex >= 0.8)
            reasons.Add("extremely high traffic volume");
        else if (road.TrafficIndex >= 0.6)
            reasons.Add("high traffic volume");
        else if (road.TrafficIndex >= 0.4)
            reasons.Add("moderate traffic volume");
        else
            reasons.Add("steady traffic flow");

        // Lane assessment
        if (road.Lanes >= 4)
            reasons.Add($"excellent accessibility with {road.Lanes} lanes");
        else if (road.Lanes >= 2)
            reasons.Add($"good accessibility with {road.Lanes} lanes");

        // Road type
        reasons.Add($"{road.RoadType} road providing good visibility");

        // Location
        reasons.Add($"strategic location in {road.City}");

        return $"Recommended due to {string.Join(", ", reasons)}.";
    }

    private class RoadCsvRecord
    {
        public string Id { get; set; } = string.Empty;
        public string RoadName { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
        public string RoadType { get; set; } = string.Empty;
        public int Lanes { get; set; }
        public int SpeedKph { get; set; }
        public double TrafficIndex { get; set; }
        public string Direction { get; set; } = string.Empty;
    }
}
