import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

const protect = (req: Request & { user?: any }, res: Response, next: NextFunction): void => {
  let token: string | undefined;

  // Check for token in the Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

      // Attach user info to the request object
      req.user = decoded;

      next(); // Move to the next function/route
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export default protect;