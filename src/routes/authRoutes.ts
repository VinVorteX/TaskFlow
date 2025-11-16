import { Router } from 'express';
import { AuthController } from '../controllers/authController.js';
import { validateRequest } from '../middleware/validation.js';
import { signupSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from '../utils/validation.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const authController = new AuthController();

router.post('/signup', validateRequest(signupSchema), authController.signup);
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/forgot-password', validateRequest(forgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password', validateRequest(resetPasswordSchema), authController.resetPassword);
router.delete('/account', authenticate, authController.deleteAccount);

export default router;