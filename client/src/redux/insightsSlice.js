
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../services/api';

// Generate AI Insights
export const fetchInsights = createAsyncThunk(
  'insights/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.post('/ai/insights', {});
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to generate insights'
      );
    }
  }
);

// Predict Spending
export const fetchPrediction = createAsyncThunk(
  'insights/predict',
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.post('/ai/predict', {});
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to predict spending'
      );
    }
  }
);

const insightsSlice = createSlice({
  name: 'insights',

  initialState: {
    insights: [],
    prediction: null,
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchInsights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInsights.fulfilled, (state, action) => {
        state.loading = false;
        state.insights = action.payload.insights || [];
      })
      .addCase(fetchInsights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchPrediction.fulfilled, (state, action) => {
        state.prediction = action.payload.prediction;
      });
  }
});

export default insightsSlice.reducer;
