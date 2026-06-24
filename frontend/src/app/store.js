import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/productsSlice';

// Task 4: Redux Toolkit store
export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});
