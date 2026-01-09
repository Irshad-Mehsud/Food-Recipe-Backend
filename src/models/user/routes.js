import {Router} from 'express';
import {postController} from './controllers/usercontrollers.js';

const router = Router();

router.post("/register", postController);

export default router;



