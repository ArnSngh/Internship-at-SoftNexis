import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  fetchProducts as fetchProductsAPI,
  createProduct as createProductAPI,
  updateProduct as updateProductAPI,
  deleteProduct as deleteProductAPI,
} from '../services/api';

// ─── Async Thunks ──────────────────────────────────────────────────────────────

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async ({ page = 1, limit = 10, query = '' } = {}, { rejectWithValue }) => {
    try {
      const res = await fetchProductsAPI(page, limit, query);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to fetch products');
    }
  }
);

export const addProduct = createAsyncThunk(
  'products/add',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await createProductAPI(formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to create product');
    }
  }
);

export const editProduct = createAsyncThunk(
  'products/edit',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateProductAPI(id, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to update product');
    }
  }
);

export const removeProduct = createAsyncThunk(
  'products/remove',
  async (id, { rejectWithValue }) => {
    try {
      await deleteProductAPI(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to delete product');
    }
  }
);

// ─── Slice ─────────────────────────────────────────────────────────────────────

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items:      [],
    status:     'idle',   // 'idle' | 'loading' | 'succeeded' | 'failed'
    error:      null,
    pagination: {
      currentPage: 1,
      totalPages:  1,
      totalItems:  0,
      limit:       10,
    },
  },
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      // ── fetchProducts ──
      .addCase(fetchProducts.pending,   (state)           => { state.status = 'loading';   state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action)   => {
        state.status     = 'succeeded';
        state.items      = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchProducts.rejected,  (state, action)   => { state.status = 'failed'; state.error = action.payload; })

      // ── addProduct ──
      .addCase(addProduct.fulfilled,    (state, action)   => { state.items.unshift(action.payload); })

      // ── editProduct ──
      .addCase(editProduct.fulfilled,   (state, action)   => {
        const idx = state.items.findIndex((p) => p._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })

      // ── removeProduct ──
      .addCase(removeProduct.fulfilled, (state, action)   => {
        state.items = state.items.filter((p) => p._id !== action.payload);
      });
  },
});

export const { clearError } = productsSlice.actions;
export default productsSlice.reducer;
