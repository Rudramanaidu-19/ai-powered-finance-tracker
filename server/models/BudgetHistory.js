import mongoose from 'mongoose';

const budgetHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  monthlyBudget: {
    type: Number,
    required: true
  },
  categoryBudgets: [
    {
      category: {
        type: String,
        required: true
      },
      limit: {
        type: Number,
        required: true
      }
    }
  ],
  savedAt: {
    type: Date,
    default: Date.now
  }
});

const BudgetHistory = mongoose.model(
  'BudgetHistory',
  budgetHistorySchema
);

export default BudgetHistory;