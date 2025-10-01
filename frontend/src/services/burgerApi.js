import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define the base URL for the API
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const burgerApi = createApi({
  reducerPath: 'burgerApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    // Health check endpoint
    getHealth: builder.query({
      query: () => '/api/health',
    }),
    
    // Get available filter options
    getFilters: builder.query({
      query: () => '/api/analysis/filters',
    }),
    
    // Analyze roads with filters
    analyzeRoads: builder.mutation({
      query: (filters) => ({
        url: '/api/analysis',
        method: 'POST',
        body: filters,
      }),
    }),
  }),
});

export const { 
  useGetHealthQuery, 
  useGetFiltersQuery, 
  useAnalyzeRoadsMutation 
} = burgerApi;
