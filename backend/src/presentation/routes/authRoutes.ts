import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new AuthController();

router.post('/auth/login', controller.login);
router.get('/auth/me', authMiddleware, controller.me);

export default router;

