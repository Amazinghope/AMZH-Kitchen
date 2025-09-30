import Recipe from "../../models/recipe/recipe.js";
import { createRecipeSchemaValidor } from "../../validators/recipeValidator.js";
import httpStatus from 'http-status';
import logger from "../../utils/logger.js";
import User from "../../models/users/user.js";

const createRecipe = async(req, res) =>{
    try{
         const {error} = createRecipeSchemaValidor.validate(req.body);
    if (error){
        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'Error',
            message: error.details[0].message,
        });
    }

    // Destructure recipe data from the request body

    const {title, ingredients, instructions, videos, userId} = req.body;
    const image = req.file ? req.file.filename: null;
    const existingTitle = await Recipe.findOne({
        title
    });
     if (existingTitle){
        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'Error',
            message: 'Title already exist', 
        });
    };

    // if( req.body.ingredients && typeof req.body.ingredients ===  'string' ){
    //     try {
    //       req.body.ingredients = JSON.parse(req.body.ingredients)  
    //     } catch (error) {
    //         return res.status(httpStatus.BAD_REQUEST).json({
    //                 status: "Error",
    //                 message: "Invalid ingredients format. Must be a valid JSON array.",
    //             });

    //     }
    // }

   

    // Create Recipe
    const createdRecipe =  await Recipe.create({
        title: title,
        ingredients: ingredients,
        instructions: instructions,
        image: image,
        videos: videos,
        userId: userId
    });
    
    const user = await User.findById(createRecipe.userId)

    // Returning a response to the user
    res.status(httpStatus.CREATED).json({
        status: 'Success',
        recipe: createdRecipe,
    });
    logger.info(`Recipe created: ${createRecipe.title} by user ${user.name}`)
    }catch(err){
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            status: 'Error',
            message: ' An error occured while creating recipe',
            err: err.message,
        });
    }
   
};
export {createRecipe};