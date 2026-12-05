
import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';
import transactionReducer from './transactionSlice';
import budgetReducer from './budgetSlice';
import insightsReducer from './insightsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    transactions: transactionReducer,
    budget: budgetReducer,
    insights: insightsReducer
  }
});

export default store;
