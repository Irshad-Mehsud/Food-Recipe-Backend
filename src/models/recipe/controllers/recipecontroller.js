import {
    createRecipeService,
    getAllRecipesService,
    getRecipeByIdService,
    updateRecipeService,
    deleteRecipeService,
    getRecipesByUserService
} from '../services/recipeservices.js';
import Recipe from '../schema/recipeschema.js';

// Create a new recipe (Chef and Admin only)
export const createRecipe = async (req, res) => {
    try {
        const { title, ingredients, instructions } = req.body;

        const recipeData = {
            title,
            ingredients,
            instructions,
            createdBy: req.user.userId
        };

        const recipe = await createRecipeService(recipeData);

        res.status(201).json({
            success: true,
            message: "Recipe created successfully",
            recipe
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create recipe",
            error: error.message
        });
    }
};

// Get all recipes (Public)
export const getAllRecipes = async (req, res) => {
    try {
        const recipes = await getAllRecipesService();

        res.status(200).json({
            success: true,
            count: recipes.length,
            recipes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch recipes",
            error: error.message
        });
    }
};

// Get single recipe by ID (Public)
export const getRecipeById = async (req, res) => {
    try {
        const { id } = req.params;

        const recipe = await getRecipeByIdService(id);

        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        res.status(200).json({
            success: true,
            recipe
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch recipe",
            error: error.message
        });
    }
};

// Update recipe (Only creator, Chef, or Admin)
export const updateRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, ingredients, instructions } = req.body;

        const recipe = await getRecipeByIdService(id);

        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        // Check if user is creator, chef, or admin
        const isCreator = recipe.createdBy._id.toString() === req.user.userId;
        const isAuthorized = isCreator || ['admin', 'chef'].includes(req.user.role);

        if (!isAuthorized) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to update this recipe"
            });
        }

        const updatedRecipe = await updateRecipeService(id, { title, ingredients, instructions });

        res.status(200).json({
            success: true,
            message: "Recipe updated successfully",
            recipe: updatedRecipe
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update recipe",
            error: error.message
        });
    }
};

// Delete recipe (Only creator, Chef, or Admin)
export const deleteRecipe = async (req, res) => {
    try {
        const { id } = req.params;

        const recipe = await getRecipeByIdService(id);

        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        // Check if user is creator, chef, or admin
        const isCreator = recipe.createdBy._id.toString() === req.user.userId;
        const isAuthorized = isCreator || ['admin', 'chef'].includes(req.user.role);

        if (!isAuthorized) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to delete this recipe"
            });
        }

        await deleteRecipeService(id);

        res.status(200).json({
            success: true,
            message: "Recipe deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete recipe",
            error: error.message
        });
    }
};

// Get recipes by user (Creator's own recipes)
export const getMyRecipes = async (req, res) => {
    try {
        const recipes = await getRecipesByUserService(req.user.userId);

        res.status(200).json({
            success: true,
            count: recipes.length,
            recipes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch your recipes",
            error: error.message
        });
        console.error(error);
    }
};
