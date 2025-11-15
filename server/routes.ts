import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertTodoSchema } from "@shared/schema";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

interface AuthRequest extends Request {
  userId?: string;
}

const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  app.post('/api/auth/signup', async (req: Request, res: Response) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: 'Email already in use' });
      }

      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      const user = await storage.createUser({
        ...validatedData,
        password: hashedPassword,
      });

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
      
      const { password, resetToken, resetTokenExpiry, ...userWithoutPassword } = user;
      res.json({ token, user: userWithoutPassword });
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Signup failed' });
    }
  });

  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
      
      const { password: _, resetToken, resetTokenExpiry, ...userWithoutPassword } = user;
      res.json({ token, user: userWithoutPassword });
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Login failed' });
    }
  });

  app.post('/api/auth/forgot-password', async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: 'Email required' });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.json({ message: 'If the email exists, a reset link has been sent' });
      }

      const resetToken = randomUUID();
      const resetTokenExpiry = new Date(Date.now() + 3600000);
      
      await storage.updateUser(user.id, {
        resetToken,
        resetTokenExpiry,
      });

      res.json({ message: 'Password reset email sent' });
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Request failed' });
    }
  });

  app.post('/api/auth/reset-password', async (req: Request, res: Response) => {
    try {
      const { token, password } = req.body;
      
      if (!token || !password) {
        return res.status(400).json({ message: 'Token and password required' });
      }

      const user = await storage.getUserByResetToken(token);

      if (!user || !user.resetTokenExpiry || new Date() > user.resetTokenExpiry) {
        return res.status(400).json({ message: 'Invalid or expired token' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      await storage.updateUser(user.id, {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
      });

      res.json({ message: 'Password reset successful' });
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Reset failed' });
    }
  });

  app.get('/api/todos', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const todos = await storage.getTodosByUserId(req.userId!);
      res.json(todos);
    } catch (error: any) {
      res.status(500).json({ message: 'Failed to fetch todos' });
    }
  });

  app.post('/api/todos', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const validatedData = insertTodoSchema.parse(req.body);
      const todo = await storage.createTodo({
        ...validatedData,
        userId: req.userId!,
      });
      res.json(todo);
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Failed to create todo' });
    }
  });

  app.patch('/api/todos/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const todo = await storage.getTodoById(id);
      
      if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
      }

      if (todo.userId !== req.userId) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      const updatedTodo = await storage.updateTodo(id, req.body);
      res.json(updatedTodo);
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Failed to update todo' });
    }
  });

  app.delete('/api/todos/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const todo = await storage.getTodoById(id);
      
      if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
      }

      if (todo.userId !== req.userId) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      await storage.deleteTodo(id);
      res.json({ message: 'Todo deleted' });
    } catch (error: any) {
      res.status(400).json({ message: error.message || 'Failed to delete todo' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
