import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
    permissions: string[];
  };
}

const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: ['products:read', 'products:write', 'orders:read_all', 'orders:write'],
  customer: ['products:read', 'orders:read_own', 'orders:write'],
};

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Expected format: 'Bearer <TOKEN>'

  if (!token) {
    return res.status(401).json({ message: 'Access denied: No session token provided.' });
  }

  const jwtSecret = process.env.JWT_SECRET || 'supersecret_champagne_watch_key_2026';

  jwt.verify(token, jwtSecret, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Access denied: Invalid or expired token.' });
    }
    const decodedUser = decoded as { id: string; email: string; role: string; permissions?: string[] };
    req.user = {
      id: decodedUser.id,
      email: decodedUser.email,
      role: decodedUser.role,
      permissions: decodedUser.permissions || ROLE_PERMISSIONS[decodedUser.role] || ROLE_PERMISSIONS['customer'],
    };
    next();
  });
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied: Requires administrative privileges.' });
  }
  next();
};

export const requirePermission = (requiredPermission: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.permissions || !req.user.permissions.includes(requiredPermission)) {
      return res.status(403).json({ message: `Access denied: Requires permission '${requiredPermission}'.` });
    }
    next();
  };
};

