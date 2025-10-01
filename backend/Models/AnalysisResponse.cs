namespace BurgerAnalysisApi.Models;

public class AnalysisResponse
{
    public List<RoadCandidate> TopRoads { get; set; } = new();
    public int TotalRoadsAnalyzed { get; set; }
    public AnalysisRequest? AppliedFilters { get; set; }
}

public class RoadCandidate
{
    public int Rank { get; set; }
    public string Id { get; set; } = string.Empty;
    public string RoadName { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string RoadType { get; set; } = string.Empty;
    public int Lanes { get; set; }
    public int SpeedKph { get; set; }
    public double TrafficIndex { get; set; }
    public string Direction { get; set; } = string.Empty;
    public double Score { get; set; }
    public string Reason { get; set; } = string.Empty;
    public object? Geometry { get; set; }
}
