import { z } from 'zod';

// API Response schemas
export const apiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.any().optional(),
});

export const userSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const todoSchema = z.object({
  _id: z.string(),
  userId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  completed: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const authResponseSchema = apiResponseSchema.extend({
  data: z.object({
    user: userSchema,
    token: z.string(),
  }),
});

export const todosResponseSchema = apiResponseSchema.extend({
  data: z.array(todoSchema),
});

export const todoResponseSchema = apiResponseSchema.extend({
  data: todoSchema,
});

// Form validation schemas
export const loginFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signupFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const forgotPasswordFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const resetPasswordFormSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const createTodoFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

export const updateTodoFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean(),
});

// Type exports
export type ApiResponse = z.infer<typeof apiResponseSchema>;
export type User = z.infer<typeof userSchema>;
export type Todo = z.infer<typeof todoSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
export type LoginForm = z.infer<typeof loginFormSchema>;
export type SignupForm = z.infer<typeof signupFormSchema>;
export type ForgotPasswordForm = z.infer<typeof forgotPasswordFormSchema>;
export type ResetPasswordForm = z.infer<typeof resetPasswordFormSchema>;
export type CreateTodoForm = z.infer<typeof createTodoFormSchema>;
export type UpdateTodoForm = z.infer<typeof updateTodoFormSchema>;