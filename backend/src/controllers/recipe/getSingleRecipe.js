import Recipe from "../../models/recipe/recipe.js";
import httpStatus, { status } from 'http-status';

export async function getSingleRecipe(req, res){
    try {
       const {id} = req.params;
       if(!id){
        return res.status(httpStatus.NOT_FOUND).json({
            status: 'Not Found',
            message: 'Please provide a valid id',
        })
       }

       let recipe;
       recipe = await Recipe.findById(id);
       if(!recipe){
        return res.status(httpStatus.NOT_FOUND).json({
            status: 'Error',
            message: 'No Recipe Found!'
        })
       } else{
        return res.status(httpStatus.OK).json({
            status: 'Success',
            message: 'Success Retrieving Recipe',
            recipeDetails: recipe,
        })
       }
    } catch (error) {
       return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'Error',
        message: error.message,
       }) 
    }
}