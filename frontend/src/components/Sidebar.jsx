import { useDispatch, useSelector } from 'react-redux';
import { 
  setSelectedCity, 
  setSelectedRoadType, 
  setMinLanes,
  resetFilters,
  toggleSidebar,
  setMapProvider,
  setAnalysisResults,
  setSelectedRoad
} from '../store/appSlice';
import { useGetFiltersQuery, useAnalyzeRoadsMutation } from '../services/burgerApi';

const Sidebar = () => {
  const dispatch = useDispatch();
  const { 
    selectedCity, 
    selectedRoadType, 
    minLanes, 
    sidebarCollapsed,
    mapProvider,
    analysisResults,
    selectedRoad
  } = useSelector(state => state.app);

  const { data: filterOptions, isLoading: loadingFilters } = useGetFiltersQuery();
  const [analyzeRoads, { isLoading: analyzing }] = useAnalyzeRoadsMutation();

  const handleAnalyze = async () => {
    try {
      const filters = {};
      if (selectedCity) filters.city = selectedCity;
      if (selectedRoadType) filters.roadType = selectedRoadType;
      if (minLanes > 1) filters.minLanes = minLanes;

      const result = await analyzeRoads(filters).unwrap();
      dispatch(setAnalysisResults(result));
      dispatch(setSelectedRoad(null));
    } catch (error) {
      console.error('Failed to analyze roads:', error);
    }
  };

  const handleReset = () => {
    dispatch(resetFilters());
    dispatch(setAnalysisResults(null));
    dispatch(setSelectedRoad(null));
  };

  const handleRoadClick = (road) => {
    dispatch(setSelectedRoad(road));
  };

  const getTrafficBadgeClass = (trafficIndex) => {
    if (trafficIndex >= 0.7) return 'traffic-high';
    if (trafficIndex >= 0.4) return 'traffic-moderate';
    return 'traffic-low';
  };

  return (
    <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <button 
        className="toggle-sidebar-btn" 
        onClick={() => dispatch(toggleSidebar())}
        title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {sidebarCollapsed ? '▶' : '◀'}
      </button>

      <div className="sidebar-header">
        <div className="sidebar-title">
          <span>🍔</span>
          <span>Best Burger</span>
        </div>
        <div className="sidebar-subtitle">Location Analyzer</div>
      </div>

      <div className="sidebar-content">
        {/* Map Provider Selection */}
        <div className="map-provider-section">
          <label>Map Provider</label>
          <div className="map-provider-toggle">
            <button
              className={`map-provider-btn ${mapProvider === 'leaflet' ? 'active' : ''}`}
              onClick={() => dispatch(setMapProvider('leaflet'))}
            >
              Leaflet
            </button>
            <button
              className={`map-provider-btn ${mapProvider === 'arcgis' ? 'active' : ''}`}
              onClick={() => dispatch(setMapProvider('arcgis'))}
            >
              ArcGIS
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-section">
          <label htmlFor="city-filter">City</label>
          <select
            id="city-filter"
            value={selectedCity}
            onChange={(e) => dispatch(setSelectedCity(e.target.value))}
            disabled={loadingFilters}
          >
            <option value="">All Cities</option>
            {filterOptions?.cities?.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-section">
          <label htmlFor="roadtype-filter">Road Type</label>
          <select
            id="roadtype-filter"
            value={selectedRoadType}
            onChange={(e) => dispatch(setSelectedRoadType(e.target.value))}
            disabled={loadingFilters}
          >
            <option value="">All Road Types</option>
            {filterOptions?.roadTypes?.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-section">
          <label htmlFor="lanes-filter">
            Minimum Lanes: {minLanes}
          </label>
          <input
            id="lanes-filter"
            type="range"
            min="1"
            max={filterOptions?.maxLanes || 6}
            value={minLanes}
            onChange={(e) => dispatch(setMinLanes(parseInt(e.target.value)))}
            disabled={loadingFilters}
          />
        </div>

        <div className="filter-actions">
          <button 
            className="btn btn-primary" 
            onClick={handleAnalyze}
            disabled={analyzing || loadingFilters}
          >
            {analyzing ? 'Analyzing...' : 'Analyze'}
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleReset}
            disabled={analyzing}
          >
            Reset
          </button>
        </div>

        {/* Results */}
        {analyzing && (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        )}

        {analysisResults && !analyzing && (
          <div className="results-section">
            <div className="results-header">
              <h3>Top Locations</h3>
              <span className="results-count">
                {analysisResults.topRoads.length} of {analysisResults.totalRoadsAnalyzed}
              </span>
            </div>

            {analysisResults.topRoads.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <div className="empty-state-text">
                  No roads found matching your criteria.
                  <br />
                  Try adjusting your filters.
                </div>
              </div>
            ) : (
              <div className="road-list">
                {analysisResults.topRoads.map((road) => (
                  <div
                    key={road.id}
                    className={`road-item ${selectedRoad?.id === road.id ? 'selected' : ''}`}
                    onClick={() => handleRoadClick(road)}
                  >
                    <div>
                      <span className="road-rank">#{road.rank}</span>
                      <span className="road-name">{road.roadName}</span>
                    </div>
                    
                    <div className="road-details">
                      <span className="road-detail">📍 {road.city}</span>
                      <span className="road-detail">🛣️ {road.roadType}</span>
                      <span className="road-detail">🚗 {road.lanes} lanes</span>
                    </div>
                    
                    <div>
                      <span className={`traffic-badge ${getTrafficBadgeClass(road.trafficIndex)}`}>
                        Traffic: {(road.trafficIndex * 100).toFixed(0)}%
                      </span>
                    </div>
                    
                    <div className="road-score">
                      Score: {(road.score * 100).toFixed(1)}%
                    </div>
                    
                    <div className="road-reason">
                      {road.reason}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!analysisResults && !analyzing && (
          <div className="empty-state">
            <div className="empty-state-icon">🍔</div>
            <div className="empty-state-text">
              Select your filters and click "Analyze" to find the best locations for your new burger joint!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
