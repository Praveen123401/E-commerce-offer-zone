import { createSlice } from '@reduxjs/toolkit';

const offerSlice = createSlice({
  name: 'offers',
  initialState: {
    offers: [],
    activeOffers: [],
    featuredOffers: [],
    categoryOffers: [],
    loading: false,
    error: null
  },
  reducers: {
    fetchOffersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchOffersSuccess: (state, action) => {
      state.offers = action.payload;
      state.loading = false;
    },
    fetchOffersError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    fetchActiveOffersSuccess: (state, action) => {
      state.activeOffers = action.payload;
    },
    
    fetchFeaturedOffersSuccess: (state, action) => {
      state.featuredOffers = action.payload;
    },
    
    fetchCategoryOffersSuccess: (state, action) => {
      state.categoryOffers = action.payload;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  fetchOffersStart,
  fetchOffersSuccess,
  fetchOffersError,
  fetchActiveOffersSuccess,
  fetchFeaturedOffersSuccess,
  fetchCategoryOffersSuccess,
  clearError
} = offerSlice.actions;

export default offerSlice.reducer;
