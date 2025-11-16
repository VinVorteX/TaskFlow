import { Todo, ITodo } from '../models/Todo.js';
import { CreateTodoInput, UpdateTodoInput } from '../utils/validation.js';

export class TodoService {
  async createTodo(userId: string, data: CreateTodoInput): Promise<ITodo> {
    const todo = await Todo.create({
      userId,
      title: data.title,
      description: data.description
    });

    return todo;
  }

  async getTodos(userId: string): Promise<ITodo[]> {
    const todos = await Todo.find({ userId }).sort({ createdAt: -1 });
    return todos;
  }

  async getTodoById(todoId: string, userId: string): Promise<ITodo | null> {
    const todo = await Todo.findOne({ _id: todoId, userId });
    return todo;
  }

  async updateTodo(todoId: string, userId: string, data: UpdateTodoInput): Promise<ITodo | null> {
    const todo = await Todo.findOneAndUpdate(
      { _id: todoId, userId },
      data,
      { new: true }
    );

    return todo;
  }

  async deleteTodo(todoId: string, userId: string): Promise<boolean> {
    const result = await Todo.findOneAndDelete({ _id: todoId, userId });
    return !!result;
  }

  async toggleTodo(todoId: string, userId: string): Promise<ITodo | null> {
    const todo = await Todo.findOne({ _id: todoId, userId });
    if (!todo) {
      return null;
    }

    todo.completed = !todo.completed;
    await todo.save();

    return todo;
  }
}