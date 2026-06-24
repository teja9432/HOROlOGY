import { Router } from 'express';
import { createOrder, getMyOrders, getAllOrders } from '../controllers/orderController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticateToken, createOrder);
router.get('/mine', authenticateToken, getMyOrders);
router.get('/', authenticateToken, requireAdmin, getAllOrders);

export default router;
