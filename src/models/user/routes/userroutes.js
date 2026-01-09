import express from 'express';
import { postController } from '../controllers/usercontrollers.js';
import { authenticate, authorizeRoleRegistration } from '../../../middlewares/auth.js';

const router = express.Router();

// Registration route with authentication check first, then authorization
router.post('/register', authenticate, authorizeRoleRegistration, postController);

export default router;
