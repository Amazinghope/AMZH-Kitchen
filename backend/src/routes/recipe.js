import express from 'express';
import { createRecipe } from '../controllers/recipe/createRecipe.js';
import { getSingleRecipe } from '../controllers/recipe/getSingleRecipe.js';
import getAllRecipes from '../controllers/recipe/getAllRecipes.js';
import { updateRecipe } from '../controllers/recipe/updateRecipe.js';
import { deleteRecipe } from '../controllers/recipe/deleteRecipe.js';
import upload from '../middleware/uploads.js';
import { authorizeUser, checkRole } from '../middleware/auth.js';

// Configure Express Route

const router = express.Router();

//defining routes
router.post('/create-recipe', upload.single('image'), createRecipe); 
router.get('/get-all-recipe',  getAllRecipes)
router.get('/recipe-details/:id', authorizeUser, checkRole('admin', 'regular'), getSingleRecipe);
router.patch('/update-recipe/:id', authorizeUser, checkRole('admin', 'regular' ), upload.single('image'), updateRecipe)
router.delete('/del-recipe/:id', authorizeUser, checkRole('admin', 'regular' ), deleteRecipe)

export default router;
