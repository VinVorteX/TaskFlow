import { Router } from 'express';
import { TodoController } from '../controllers/todoController.js';
import { authMiddleware } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validation.js';
import { createTodoSchema, updateTodoSchema } from '../utils/validation.js';

const router = Router();
const todoController = new TodoController();

// Apply auth middleware to all todo routes
router.use(authMiddleware);

router.post('/', validateRequest(createTodoSchema), todoController.createTodo);
router.get('/', todoController.getTodos);
router.patch('/:id', validateRequest(updateTodoSchema), todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);
router.patch('/:id/toggle', todoController.toggleTodo);

export default router;