import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Filter values
  selectedCity: '',
  selectedRoadType: '',
  minLanes: 1,
  
  // UI state
  sidebarCollapsed: false,
  mapProvider: 'leaflet', // 'leaflet' or 'arcgis'
  
  // Results
  analysisResults: null,
  selectedRoad: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setSelectedCity: (state, action) => {
      state.selectedCity = action.payload;
    },
    setSelectedRoadType: (state, action) => {
      state.selectedRoadType = action.payload;
    },
    setMinLanes: (state, action) => {
      state.minLanes = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setMapProvider: (state, action) => {
      state.mapProvider = action.payload;
    },
    setAnalysisResults: (state, action) => {
      state.analysisResults = action.payload;
    },
    setSelectedRoad: (state, action) => {
      state.selectedRoad = action.payload;
    },
    resetFilters: (state) => {
      state.selectedCity = '';
      state.selectedRoadType = '';
      state.minLanes = 1;
    },
  },
});

export const {
  setSelectedCity,
  setSelectedRoadType,
  setMinLanes,
  toggleSidebar,
  setMapProvider,
  setAnalysisResults,
  setSelectedRoad,
  resetFilters,
} = appSlice.actions;

export default appSlice.reducer;
