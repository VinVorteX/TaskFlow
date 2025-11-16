import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types/index.js';
import { TodoService } from '../services/todoService.js';
import { CreateTodoInput, UpdateTodoInput } from '../utils/validation.js';

const todoService = new TodoService();

export class TodoController {
  async createTodo(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const data: CreateTodoInput = req.body;
      const userId = req.userId!;
      
      const todo = await todoService.createTodo(userId, data);

      res.status(201).json({
        success: true,
        message: 'Todo created successfully',
        data: todo
      });
    } catch (error) {
      next(error);
    }
  }

  async getTodos(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.userId!;
      const todos = await todoService.getTodos(userId);

      res.status(200).json({
        success: true,
        message: 'Todos retrieved successfully',
        data: todos
      });
    } catch (error) {
      next(error);
    }
  }

  async updateTodo(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateTodoInput = req.body;
      const userId = req.userId!;

      const todo = await todoService.updateTodo(id, userId, data);
      
      if (!todo) {
        res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Todo updated successfully',
        data: todo
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteTodo(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;

      const deleted = await todoService.deleteTodo(id, userId);
      
      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Todo deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async toggleTodo(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;

      const todo = await todoService.toggleTodo(id, userId);
      
      if (!todo) {
        res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Todo toggled successfully',
        data: todo
      });
    } catch (error) {
      next(error);
    }
  }
}