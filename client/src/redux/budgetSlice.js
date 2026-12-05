
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../services/api';

// Get Budget
export const fetchBudget = createAsyncThunk(
  'budget/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get('/budget');
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch budget'
      );
    }
  }
);

// Set Budget
export const setBudget = createAsyncThunk(
  'budget/set',
  async (budgetData, { rejectWithValue }) => {
    try {
      const response = await API.post('/budget', budgetData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to set budget'
      );
    }
  }
);

// Update Budget
export const updateBudget = createAsyncThunk(
  'budget/update',
  async (budgetData, { rejectWithValue }) => {
    try {
      const response = await API.put('/budget', budgetData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update budget'
      );
    }
  }
);

const budgetSlice = createSlice({
  name: 'budget',

  initialState: {
    budget: null,
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchBudget.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudget.fulfilled, (state, action) => {
        state.loading = false;
        state.budget = action.payload.data;
      })
      .addCase(fetchBudget.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(setBudget.fulfilled, (state, action) => {
        state.budget = action.payload.data;
      })

      .addCase(updateBudget.fulfilled, (state, action) => {
        state.budget = action.payload.data;
      });
  }
});

export default budgetSlice.reducer;
