import { configureStore } from '@reduxjs/toolkit';
import { burgerApi } from '../services/burgerApi';
import appReducer from './appSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    [burgerApi.reducerPath]: burgerApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(burgerApi.middleware),
});
