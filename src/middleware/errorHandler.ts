import { Request, Response, NextFunction } from 'express';
import { Log } from '../models/Log.js';

export const errorHandler = async (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Log error to MongoDB
    await Log.create({
      message: error.message || 'Internal Server Error',
      stack: error.stack,
      route: req.path,
      method: req.method
    });
  } catch (logError) {
    console.error('Failed to log error to database:', logError);
  }

  // Log to console for development
  console.error('Error:', error);

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
};