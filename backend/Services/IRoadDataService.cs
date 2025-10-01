using BurgerAnalysisApi.Models;

namespace BurgerAnalysisApi.Services;

public interface IRoadDataService
{
    Task<List<RoadSegment>> LoadRoadDataAsync();
    Task<AnalysisResponse> AnalyzeRoadsAsync(AnalysisRequest request);
}
