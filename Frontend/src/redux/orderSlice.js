import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
    filter: {
      status: 'all'
    }
  },
  reducers: {
    // Fetch orders
    fetchOrdersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchOrdersSuccess: (state, action) => {
      state.orders = action.payload;
      state.loading = false;
    },
    fetchOrdersError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    // Single order
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload;
    },
    
    // Create order
    createOrderStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createOrderSuccess: (state, action) => {
      state.orders.push(action.payload);
      state.currentOrder = action.payload;
      state.loading = false;
    },
    createOrderError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    // Update order status
    updateOrderStatusSuccess: (state, action) => {
      const index = state.orders.findIndex(o => o._id === action.payload._id);
      if (index !== -1) {
        state.orders[index] = action.payload;
      }
      if (state.currentOrder?._id === action.payload._id) {
        state.currentOrder = action.payload;
      }
    },
    
    // Cancel order
    requestCancellationSuccess: (state, action) => {
      const index = state.orders.findIndex(o => o._id === action.payload._id);
      if (index !== -1) {
        state.orders[index] = action.payload;
      }
    },
    
    // Filter
    setStatusFilter: (state, action) => {
      state.filter.status = action.payload;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  fetchOrdersStart,
  fetchOrdersSuccess,
  fetchOrdersError,
  setCurrentOrder,
  createOrderStart,
  createOrderSuccess,
  createOrderError,
  updateOrderStatusSuccess,
  requestCancellationSuccess,
  setStatusFilter,
  clearError
} = orderSlice.actions;

export default orderSlice.reducer;
