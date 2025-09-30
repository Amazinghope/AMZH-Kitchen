import Recipe from "../../models/recipe/recipe.js";
import httpStatus from 'http-status';


const getAllRecipes = async (req, res) => {
  try {
    const allRecipes = await Recipe.find({});
    if (allRecipes) {
      return res.status(httpStatus.OK).json({
        status: "Success",
        recipesDetails: allRecipes,
      });
    } else {
      return res.status(httpStatus.NOT_FOUND).json({
        status: "Not Found",
        message: "No recipe found!",
      });
    }
  } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'Error',
        message: err.message
    })
  }
};

export default getAllRecipes;