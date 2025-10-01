using BurgerAnalysisApi.Models;
using BurgerAnalysisApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace BurgerAnalysisApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalysisController : ControllerBase
{
    private readonly ILogger<AnalysisController> _logger;
    private readonly IRoadDataService _roadDataService;

    public AnalysisController(
        ILogger<AnalysisController> logger,
        IRoadDataService roadDataService)
    {
        _logger = logger;
        _roadDataService = roadDataService;
    }

    /// <summary>
    /// Analyze roads based on traffic and filters to find best locations for burger outlet
    /// </summary>
    /// <param name="request">Analysis request with optional filters</param>
    /// <returns>Top 10 road candidates ranked by score</returns>
    [HttpPost]
    [ProducesResponseType(typeof(AnalysisResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<IActionResult> AnalyzeRoads([FromBody] AnalysisRequest request)
    {
        try
        {
            _logger.LogInformation(
                "Analysis requested - City: {City}, RoadType: {RoadType}, MinLanes: {MinLanes}",
                request.City ?? "All",
                request.RoadType ?? "All",
                request.MinLanes?.ToString() ?? "Any");

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var result = await _roadDataService.AnalyzeRoadsAsync(request);

            if (result.TopRoads.Count == 0)
            {
                return Ok(new
                {
                    topRoads = new List<RoadCandidate>(),
                    totalRoadsAnalyzed = 0,
                    appliedFilters = request,
                    message = "No roads found matching the specified criteria"
                });
            }

            return Ok(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error processing analysis request");
            return StatusCode(500, new
            {
                error = "An error occurred while processing your request",
                message = ex.Message
            });
        }
    }

    /// <summary>
    /// Get available filter options
    /// </summary>
    /// <returns>Lists of available cities and road types</returns>
    [HttpGet("filters")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetFilterOptions()
    {
        try
        {
            var roads = await _roadDataService.LoadRoadDataAsync();
            
            var cities = roads.Select(r => r.City).Distinct().OrderBy(c => c).ToList();
            var roadTypes = roads.Select(r => r.RoadType).Distinct().OrderBy(rt => rt).ToList();
            var maxLanes = roads.Max(r => r.Lanes);

            return Ok(new
            {
                cities,
                roadTypes,
                maxLanes
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving filter options");
            return StatusCode(500, new
            {
                error = "An error occurred while retrieving filter options",
                message = ex.Message
            });
        }
    }
}
