import { Router } from 'express';
import { getDashboard } from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const r = Router();
r.get('/', protect, getDashboard);

export default r;
