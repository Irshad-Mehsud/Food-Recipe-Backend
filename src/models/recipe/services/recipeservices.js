import Recipe from '../schema/recipeschema.js';

// Service to create a recipe
export const createRecipeService = async (recipeData) => {
    const recipe = await Recipe.create(recipeData);
    await recipe.populate('createdBy', 'name email role');
    return recipe;
};

// Service to get all recipes
export const getAllRecipesService = async () => {
    const recipes = await Recipe.find()
        .populate('createdBy', 'name email role')
        .sort({ createdAt: -1 });
    return recipes;
};

// Service to get recipe by ID
export const getRecipeByIdService = async (id) => {
    const recipe = await Recipe.findById(id)
        .populate('createdBy', 'name email role');
    return recipe;
};

// Service to update recipe
export const updateRecipeService = async (id, updateData) => {
    const recipe = await Recipe.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
    ).populate('createdBy', 'name email role');
    return recipe;
};

// Service to delete recipe
export const deleteRecipeService = async (id) => {
    const recipe = await Recipe.findByIdAndDelete(id);
    return recipe;
};

// Service to get recipes by user ID
export const getRecipesByUserService = async (userId) => {
    const recipes = await Recipe.find({ createdBy: userId })
        .populate('createdBy', 'name email role')
        .sort({ createdAt: -1 });
    return recipes;
};
