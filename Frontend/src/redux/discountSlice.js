import { createSlice } from '@reduxjs/toolkit';

const discountSlice = createSlice({
  name: 'discounts',
  initialState: {
    discounts: [],
    activeDiscounts: [],
    appliedDiscount: null,
    discountInfo: null,
    loading: false,
    error: null
  },
  reducers: {
    fetchDiscountsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDiscountsSuccess: (state, action) => {
      state.discounts = action.payload;
      state.loading = false;
    },
    fetchDiscountsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    fetchActiveDiscountsSuccess: (state, action) => {
      state.activeDiscounts = action.payload;
    },
    
    validateDiscountStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    validateDiscountSuccess: (state, action) => {
      state.discountInfo = action.payload;
      state.loading = false;
    },
    validateDiscountError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.discountInfo = null;
    },
    
    applyDiscountSuccess: (state, action) => {
      state.appliedDiscount = action.payload;
      state.discountInfo = action.payload;
    },
    
    removeDiscount: (state) => {
      state.appliedDiscount = null;
      state.discountInfo = null;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  fetchDiscountsStart,
  fetchDiscountsSuccess,
  fetchDiscountsError,
  fetchActiveDiscountsSuccess,
  validateDiscountStart,
  validateDiscountSuccess,
  validateDiscountError,
  applyDiscountSuccess,
  removeDiscount,
  clearError
} = discountSlice.actions;

export default discountSlice.reducer;
