import { Router } from 'express';
import { createRazorpayOrder, verifyPaymentSignature } from '../controllers/paymentController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.post('/razorpay/create', authenticateToken, createRazorpayOrder);
router.post('/verify', authenticateToken, verifyPaymentSignature);

export default router;
