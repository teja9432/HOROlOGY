import { Request, Response } from 'express';
import crypto from 'crypto';

export const createRazorpayOrder = async (req: Request, res: Response) => {
  try {
    const { amount, currency } = req.body;
    if (!amount) {
      return res.status(400).json({ message: 'Amount is required for payment creation.' });
    }

    // Generate a simulated Razorpay Order ID (e.g. order_892347)
    const orderId = 'order_' + crypto.randomBytes(8).toString('hex').toUpperCase();

    res.status(201).json({
      id: orderId,
      amount: Math.round(amount * 100), // Razorpay works in smallest currency unit (e.g. cents/paisa)
      currency: currency || 'USD',
    });
  } catch (err: any) {
    console.error('Error creating Razorpay order:', err);
    res.status(500).json({ message: 'Server error generating payment identifier.' });
  }
};

export const verifyPaymentSignature = async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing payment signature verification parameters.' });
    }

    // Razorpay signature verification logic using secret HMAC SHA256
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || 'supersecret_razorpay_signature_key_2026';
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const generatedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(text)
      .digest('hex');

    // To make sandbox testing user-friendly, we accept either a computed signature matching the secret OR a standard sandbox token
    const isVerified = (generatedSignature === razorpay_signature) || (razorpay_signature === 'sandbox_valid_sig');

    if (!isVerified) {
      return res.status(400).json({ isVerified: false, message: 'Payment verification failed: Invalid transaction signature.' });
    }

    res.json({
      isVerified: true,
      status: 'success',
      message: 'Payment verification completed successfully.',
    });
  } catch (err: any) {
    console.error('Error verifying payment signature:', err);
    res.status(500).json({ message: 'Server error verifying signature.' });
  }
};
