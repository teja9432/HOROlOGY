import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { dataService } from '../config/dataService.js';
import { AuthRequest } from '../middleware/auth.js';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret_champagne_watch_key_2026';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all fields.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    // Check if user exists
    const existingUser = await dataService.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Save user
    const newUser = await dataService.createUser({
      name,
      email,
      passwordHash,
      role: role || 'customer',
    });

    const ROLE_PERMISSIONS: Record<string, string[]> = {
      admin: ['products:read', 'products:write', 'orders:read_all', 'orders:write'],
      customer: ['products:read', 'orders:read_own', 'orders:write'],
    };
    const permissions = ROLE_PERMISSIONS[newUser.role] || ROLE_PERMISSIONS['customer'];

    // Create Token
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, role: newUser.role, permissions },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err: any) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during user registration.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter all fields.' });
    }

    // Check user
    const user = await dataService.getUserByEmail(email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials: User does not exist.' });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials: Password incorrect.' });
    }

    const ROLE_PERMISSIONS: Record<string, string[]> = {
      admin: ['products:read', 'products:write', 'orders:read_all', 'orders:write'],
      customer: ['products:read', 'orders:read_own', 'orders:write'],
    };
    const permissions = ROLE_PERMISSIONS[user.role] || ROLE_PERMISSIONS['customer'];

    // Create Token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role, permissions },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err: any) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during user login.' });
  }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized.' });
    }
    const user = await dataService.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err: any) {
    console.error('Get profile error:', err);
    res.status(500).json({ message: 'Server error retrieving profile details.' });
  }
};
