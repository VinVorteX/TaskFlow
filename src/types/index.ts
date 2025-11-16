import { Request } from 'express';

export interface AuthRequest extends Request {
  userId?: string;
  user?: {
    userId: string;
    email: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface UserPayload {
  userId: string;
  email: string;
}