using System.ComponentModel.DataAnnotations;

namespace BurgerAnalysisApi.Models;

public class AnalysisRequest
{
    public string? City { get; set; }
    public string? RoadType { get; set; }
    
    [Range(1, 10)]
    public int? MinLanes { get; set; }
}
