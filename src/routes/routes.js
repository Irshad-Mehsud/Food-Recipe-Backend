import { Router } from "express";
import userRoutes from "../models/user/routes.js";
import recipeRoutes from "../models/recipe/routes/recipeRoutes.js";

const router = Router();

router.use("/",userRoutes);
router.use("/recipes",recipeRoutes);

export default router;