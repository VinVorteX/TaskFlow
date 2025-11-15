import { type User, type InsertUser, type Todo, type InsertTodo } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByResetToken(token: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  
  getTodosByUserId(userId: string): Promise<Todo[]>;
  getTodoById(id: string): Promise<Todo | undefined>;
  createTodo(todo: InsertTodo & { userId: string }): Promise<Todo>;
  updateTodo(id: string, data: Partial<Todo>): Promise<Todo | undefined>;
  deleteTodo(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private todos: Map<string, Todo>;

  constructor() {
    this.users = new Map();
    this.todos = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async getUserByResetToken(token: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.resetToken === token,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      resetToken: null,
      resetTokenExpiry: null,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...data };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getTodosByUserId(userId: string): Promise<Todo[]> {
    return Array.from(this.todos.values())
      .filter((todo) => todo.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getTodoById(id: string): Promise<Todo | undefined> {
    return this.todos.get(id);
  }

  async createTodo(todoData: InsertTodo & { userId: string }): Promise<Todo> {
    const id = randomUUID();
    const todo: Todo = {
      id,
      title: todoData.title,
      description: todoData.description || null,
      completed: todoData.completed || false,
      dueDate: todoData.dueDate || null,
      userId: todoData.userId,
      createdAt: new Date(),
    };
    this.todos.set(id, todo);
    return todo;
  }

  async updateTodo(id: string, data: Partial<Todo>): Promise<Todo | undefined> {
    const todo = this.todos.get(id);
    if (!todo) return undefined;
    
    const updatedTodo = { ...todo, ...data };
    this.todos.set(id, updatedTodo);
    return updatedTodo;
  }

  async deleteTodo(id: string): Promise<boolean> {
    return this.todos.delete(id);
  }
}

export const storage = new MemStorage();
