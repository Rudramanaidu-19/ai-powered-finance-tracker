
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

import {
  setBudget,
  getBudget,
  updateBudget,
  getBudgetHistory
} from '../controllers/budgetController.js';

const router = express.Router();

router.post('/', protect, setBudget);
router.get('/', protect, getBudget);
router.put('/', protect, updateBudget);

// Get previous budget history
router.get('/history', protect, getBudgetHistory);

export default router;
