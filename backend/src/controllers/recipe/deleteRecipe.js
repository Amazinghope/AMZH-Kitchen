import Recipe from "../../models/recipe/recipe.js";
import httpStatus, { status } from 'http-status';

export const deleteRecipe = async(req, res)=>{
    try {
        const {id} = req.params
        let recipe;
        recipe = await Recipe.findById(id)
        if(!recipe){
            return res.status(httpStatus.NOT_FOUND).json({
                status: 'Not found',
                message: 'No record found'
            })
        }
        recipe = await Recipe.findByIdAndDelete(id)
        res.status(httpStatus.OK).json({
        status: 'success',
        message: `Recipe with id: ${id} has been successfully deleted`
        })
    } catch (error) {
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            status: 'Error',
            message: 'No recipe found',
            error: error.message
        })
    }
}