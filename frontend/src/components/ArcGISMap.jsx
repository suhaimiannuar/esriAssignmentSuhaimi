import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import Graphic from '@arcgis/core/Graphic';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import Polyline from '@arcgis/core/geometry/Polyline';
import SimpleLineSymbol from '@arcgis/core/symbols/SimpleLineSymbol';
import PopupTemplate from '@arcgis/core/PopupTemplate';

// Default center for Selangor
const SELANGOR_CENTER = [101.5183, 3.0738]; // Note: ArcGIS uses [lng, lat]
const DEFAULT_ZOOM = 10;

const ArcGISMap = () => {
  const mapDiv = useRef(null);
  const mapView = useRef(null);
  const graphicsLayer = useRef(null);
  
  const { analysisResults, selectedRoad } = useSelector(state => state.app);

  // Initialize map
  useEffect(() => {
    if (!mapDiv.current) return;

    const map = new Map({
      basemap: 'streets-navigation-vector',
    });

    graphicsLayer.current = new GraphicsLayer();
    map.add(graphicsLayer.current);

    mapView.current = new MapView({
      container: mapDiv.current,
      map: map,
      center: SELANGOR_CENTER,
      zoom: DEFAULT_ZOOM,
    });

    return () => {
      if (mapView.current) {
        mapView.current.destroy();
      }
    };
  }, []);

  // Update roads graphics when results change
  useEffect(() => {
    if (!graphicsLayer.current || !analysisResults) return;

    // Clear existing graphics
    graphicsLayer.current.removeAll();

    // Add roads to map
    analysisResults.topRoads.forEach(road => {
      const isSelected = selectedRoad && road.id === selectedRoad.id;
      
      // Convert GeoJSON coordinates to ArcGIS Polyline
      const paths = road.geometry.coordinates.map(coord => [coord[0], coord[1]]);
      
      const polyline = new Polyline({
        paths: [paths],
        spatialReference: { wkid: 4326 }
      });

      // Get color based on traffic index
      const color = getColorByTrafficIndex(road.trafficIndex);
      const width = isSelected ? 6 : (road.lanes || 3);
      const opacity = !selectedRoad ? 0.8 : (isSelected ? 1 : 0.3);

      const lineSymbol = new SimpleLineSymbol({
        color: hexToRgba(color, opacity),
        width: width,
        cap: 'round',
        join: 'round',
      });

      const popupTemplate = new PopupTemplate({
        title: '{roadName}',
        content: `
          <div style="font-family: sans-serif;">
            <p><strong>City:</strong> {city}</p>
            <p><strong>Type:</strong> {roadType}</p>
            <p><strong>Lanes:</strong> {lanes}</p>
            <p><strong>Traffic Index:</strong> {trafficIndex}</p>
            <p><strong>Score:</strong> {score}</p>
            <p style="font-style: italic; margin-top: 10px;">{reason}</p>
          </div>
        `
      });

      const graphic = new Graphic({
        geometry: polyline,
        symbol: lineSymbol,
        attributes: {
          ...road,
          trafficIndex: (road.trafficIndex * 100).toFixed(0) + '%',
          score: (road.score * 100).toFixed(1) + '%',
        },
        popupTemplate: popupTemplate,
      });

      graphicsLayer.current.add(graphic);
    });

    // Zoom to graphics extent if we have roads
    if (analysisResults.topRoads.length > 0) {
      mapView.current?.goTo(graphicsLayer.current.graphics, {
        duration: 1000,
      }).catch(err => {
        console.warn('Failed to zoom to graphics:', err);
      });
    }

  }, [analysisResults, selectedRoad]);

  // Zoom to selected road
  useEffect(() => {
    if (!mapView.current || !selectedRoad || !selectedRoad.geometry) return;

    // Convert GeoJSON coordinates to ArcGIS Polyline
    const paths = selectedRoad.geometry.coordinates.map(coord => [coord[0], coord[1]]);
    
    const polyline = new Polyline({
      paths: [paths],
      spatialReference: { wkid: 4326 }
    });

    // Zoom to the selected road with animation
    mapView.current.goTo({
      target: polyline,
      zoom: 15
    }, {
      duration: 1000,
      easing: 'ease-in-out'
    }).catch(err => {
      console.warn('Failed to zoom to selected road:', err);
    });
  }, [selectedRoad]);

  const getColorByTrafficIndex = (trafficIndex) => {
    if (trafficIndex >= 0.8) return '#d32f2f'; // Red - very high traffic
    if (trafficIndex >= 0.6) return '#f57c00'; // Orange - high traffic
    if (trafficIndex >= 0.4) return '#fbc02d'; // Yellow - moderate traffic
    if (trafficIndex >= 0.2) return '#7cb342'; // Light green - low traffic
    return '#9e9e9e'; // Gray - very low traffic
  };

  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b, alpha];
  };

  return <div id="map" ref={mapDiv} style={{ width: '100%', height: '100%' }} />;
};

export default ArcGISMap;
