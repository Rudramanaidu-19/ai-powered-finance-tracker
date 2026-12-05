import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getMonthlyReport } from '../controllers/reportController.js';

const router = express.Router();

router.get('/monthly', protect, getMonthlyReport);

export default router;