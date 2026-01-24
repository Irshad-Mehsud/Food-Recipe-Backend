import {Router} from 'express';
import {postController,getAllUsersController,findAdminController} from './controllers/usercontrollers.js';

const router = Router();

router.post("/register", postController);
router.get("/users",getAllUsersController);
router.get("/admin",findAdminController);
export default router;



