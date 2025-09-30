import express from "express";
import { getUserCountByRole } from "../controllers/analytics/analyticsController.js";
import { getRecipeStats } from "../controllers/analytics/recipeStats.js";
import { getRecipesWithUserDetails } from "../controllers/analytics/getRecpesWithUserDetails.js";
import { getUsersWithRecipes } from "../controllers/analytics/getUserWithRecipe.js";
import { userStats } from "../controllers/analytics/usersStats.js";
import {authorizeUser, checkRole} from '../middleware/auth.js'
// configure express route
const router = express.Router();
//defining endpoints for routes
router.route('/users-with-recipes').get(authorizeUser, checkRole, getUsersWithRecipes);
router.get('/user-role-count', authorizeUser, checkRole, getUserCountByRole)
router.get('/recipe-stats', authorizeUser, checkRole, getRecipeStats)
router.get('/recipe-with-userDetails', authorizeUser, checkRole, getRecipesWithUserDetails)
// router.get('/users-with-recipes', authorizeUser, checkRole, getUsersWithRecipes)
router.get('/user-stats', authorizeUser, checkRole, userStats)

export default router