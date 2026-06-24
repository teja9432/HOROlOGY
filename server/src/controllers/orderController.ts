import { Response } from 'express';
import { dataService } from '../config/dataService.js';
import { AuthRequest } from '../middleware/auth.js';

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, shippingAddress, paymentMethod, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty. Order cannot be created.' });
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode) {
      return res.status(400).json({ message: 'Please provide full shipping details.' });
    }

    if (!totalAmount) {
      return res.status(400).json({ message: 'Missing order total amount value.' });
    }

    if (!req.user) {
      return res.status(401).json({ message: 'User session not found.' });
    }

    // Verify stock availability before committing order
    for (const item of items) {
      const product = await dataService.getProductById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.name} not found.` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${item.name}. Available: ${product.stock}` });
      }
    }

    // Save order
    const newOrder = await dataService.createOrder({
      user: req.user.id,
      items,
      shippingAddress,
      totalAmount,
      status: 'Paid', // Instantly authorize as Paid for sandbox simplicity
      paymentMethod: paymentMethod || 'Card',
    });

    res.status(201).json(newOrder);
  } catch (err: any) {
    console.error('Order creation error:', err);
    if (err.message && err.message.includes('Insufficient stock')) {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Server error processing the order check out.' });
  }
};

export const getMyOrders = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized.' });
    }
    const orders = await dataService.getOrdersByUserId(req.user.id);
    res.json(orders);
  } catch (err: any) {
    console.error('Fetch my orders error:', err);
    res.status(500).json({ message: 'Server error retrieving your orders.' });
  }
};

export const getAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await dataService.getAllOrders();
    res.json(orders);
  } catch (err: any) {
    console.error('Fetch all orders error:', err);
    res.status(500).json({ message: 'Server error retrieving platform orders.' });
  }
};
