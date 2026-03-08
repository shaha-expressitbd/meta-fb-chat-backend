import { Router } from 'express';
import { authController } from './auth_controller';

const router = Router();

router.post('/register-tenant', authController.registerTenant);
router.post('/login', authController.login);

export const authRoutes = router;
