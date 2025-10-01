import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap, LayersControl } from 'react-leaflet';
import { useSelector } from 'react-redux';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const { BaseLayer } = LayersControl;

// Default center for Selangor
const SELANGOR_CENTER = [3.0738, 101.5183];
const DEFAULT_ZOOM = 10;

// Component to handle map updates and zoom control position
const MapUpdater = ({ selectedRoad }) => {
  const map = useMap();

  // Move zoom control to top-right
  useEffect(() => {
    const zoomControl = L.control.zoom({ position: 'topright' });
    zoomControl.addTo(map);
    
    return () => {
      zoomControl.remove();
    };
  }, [map]);

  // Zoom to selected road
  useEffect(() => {
    if (selectedRoad && selectedRoad.geometry) {
      // Get coordinates from the road geometry
      const coords = selectedRoad.geometry.coordinates;
      
      // Create bounds from the road coordinates
      const bounds = L.latLngBounds(
        coords.map(coord => [coord[1], coord[0]]) // Convert [lng, lat] to [lat, lng]
      );
      
      // Fit map to bounds with padding
      map.fitBounds(bounds, { 
        padding: [50, 50],
        maxZoom: 15,
        animate: true,
        duration: 1
      });
    }
  }, [selectedRoad, map]);

  return null;
};

const LeafletMap = () => {
  const { analysisResults, selectedRoad } = useSelector(state => state.app);

  const getColorByTrafficIndex = (trafficIndex) => {
    if (trafficIndex >= 0.8) return '#d32f2f'; // Red - very high traffic
    if (trafficIndex >= 0.6) return '#f57c00'; // Orange - high traffic
    if (trafficIndex >= 0.4) return '#fbc02d'; // Yellow - moderate traffic
    if (trafficIndex >= 0.2) return '#7cb342'; // Light green - low traffic
    return '#9e9e9e'; // Gray - very low traffic
  };

  const getLineWeight = (road) => {
    if (selectedRoad && road.id === selectedRoad.id) return 6;
    return road.lanes || 3;
  };

  const getLineOpacity = (road) => {
    if (!selectedRoad) return 0.8;
    if (road.id === selectedRoad.id) return 1;
    return 0.3;
  };

  const onEachFeature = (feature, layer) => {
    const road = feature.properties;
    const tooltipContent = `
      <div style="font-family: sans-serif;">
        <strong>${road.roadName}</strong><br/>
        City: ${road.city}<br/>
        Type: ${road.roadType}<br/>
        Lanes: ${road.lanes}<br/>
        Traffic: ${(road.trafficIndex * 100).toFixed(0)}%<br/>
        Score: ${(road.score * 100).toFixed(1)}%
      </div>
    `;
    layer.bindTooltip(tooltipContent);
  };

  const roadStyle = (feature) => {
    const road = feature.properties;
    return {
      color: getColorByTrafficIndex(road.trafficIndex),
      weight: getLineWeight(road),
      opacity: getLineOpacity(road),
      lineCap: 'round',
      lineJoin: 'round',
    };
  };

  // Convert roads to GeoJSON format
  const getRoadsGeoJSON = () => {
    if (!analysisResults || !analysisResults.topRoads) return null;

    return {
      type: 'FeatureCollection',
      features: analysisResults.topRoads.map(road => ({
        type: 'Feature',
        properties: road,
        geometry: road.geometry,
      })),
    };
  };

  const roadsGeoJSON = getRoadsGeoJSON();

  return (
    <MapContainer
      center={SELANGOR_CENTER}
      zoom={DEFAULT_ZOOM}
      style={{ width: '100%', height: '100%' }}
      zoomControl={false}
    >
      <MapUpdater selectedRoad={selectedRoad} />
      
      {/* Layer Control with different map styles - Top Right */}
      <LayersControl position="topright">
        <BaseLayer checked name="OpenStreetMap">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </BaseLayer>
        
        <BaseLayer name="OpenStreetMap HOT">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a>'
            url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
          />
        </BaseLayer>
        
        <BaseLayer name="Satellite (Esri)">
          <TileLayer
            attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </BaseLayer>
        
        <BaseLayer name="Streets (CartoDB)">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
        </BaseLayer>
        
        <BaseLayer name="Dark Mode (CartoDB)">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
        </BaseLayer>
        
        <BaseLayer name="Topographic">
          <TileLayer
            attribution='Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>'
            url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          />
        </BaseLayer>
      </LayersControl>
      
      {roadsGeoJSON && (
        <GeoJSON
          key={JSON.stringify(roadsGeoJSON) + (selectedRoad?.id || '')}
          data={roadsGeoJSON}
          style={roadStyle}
          onEachFeature={onEachFeature}
        />
      )}
    </MapContainer>
  );
};

export default LeafletMap;
