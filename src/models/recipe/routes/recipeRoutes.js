import { Router } from 'express';
import {
    createRecipe,
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe,
    getMyRecipes
} from '../controllers/recipecontroller.js';
import { authenticate, requireAuth, requireRole } from '../../../middlewares/auth.js';

const router = Router();

// Public routes
router.get('/', getAllRecipes);
router.get('/:id', getRecipeById);

// Protected routes - require authentication
router.get('/my-recipes', requireAuth, getMyRecipes);

// Chef and Admin only routes
router.post('/', requireAuth, requireRole('admin', 'chef'), createRecipe);

// Update and Delete - require authentication (checked in controller)
router.put('/:id', requireAuth, updateRecipe);
router.delete('/:id', requireAuth, deleteRecipe);

export default router;
