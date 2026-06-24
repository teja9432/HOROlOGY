import { Router } from 'express';
import { checkServiceability } from '../controllers/shippingController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.post('/serviceability', authenticateToken, checkServiceability);

export default router;
