import Recipe from "../../models/recipe/recipe.js";
import httpStatus from "http-status"; // Removed unused import

export const updateRecipe = async (req, res) => {
  try {
    const { title, ingredients, instructions, videos } = req.body;
    const { id } = req.params;

    

    let recipe;
    recipe = await Recipe.findById(id);
    if (!recipe) {
      return res.status(httpStatus.NOT_FOUND).json({
        status: "Not Found",
        message: "Recipe not found!",
      });
    }

    // Create an object to update only the fields that are provided
    const updatedFields = {};
    if (title) updatedFields.title = title;
    if (ingredients) updatedFields.ingredients = ingredients;
    if (instructions) updatedFields.instructions = instructions;
     if (videos) updatedFields.videos = videos;
    // if (req.file) updatedFields = req.file.filename;



    // Update the recipe with the updated fields only
    recipe = await Recipe.findByIdAndUpdate(id, updatedFields, { new: true });

    res.status(httpStatus.OK).json({
      status: "Success",
      recipeDetails: recipe,
    });
  } catch (error) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: "No recipe found",
      error: error.message,
    });
  }
};

// import Recipe from "../../models/recipe/recipe.js";
// import httpStatus, { status } from 'http-status';

// export const updateRecipe = async(req, res)=>{
// try {
//     const {title, ingredients, instructions} = req.body;
//     const {id} = req.params

//     console.log(req.body)

//     let recipe;
//     recipe = await Recipe.findById(id)
//     if(!recipe){
//         return res.status(httpStatus.NOT_FOUND).json({
//             status: 'Not Found',
//             message: 'Recipe not found!'
//         })
//     }

//     if(title){
//      recipe = await Recipe.findByIdAndUpdate(id,
//          {ingredients: ingredients, instructions: instructions, title: title},
//         {new: true})
//     }

//     res.status(httpStatus.OK).json({
//         status: 'Success',
//         recipeDetails: recipe,
//     });

// } catch (error) {
//     return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
//             status: 'Error',
//             message: 'No recipe found',
//             error: error.message
//         })

// }
// }

// import Recipe from "../../models/recipe/recipe.js";
// import httpStatus from 'http-status';

// export const updateRecipe = async (req, res) => {
//     // console.log("REQ BODY:", req.body); // See what is coming in

//   try {
//     const { title, ingredients, instructions, video } = req.body;
//     const { id } = req.params;

//     console.log("Updating recipe with ID:", id);
//     console.log("Body:", req.body);
//     console.log("File:", req.file);

//     const recipe = await Recipe.findById(id);
//     if (!recipe) {
//       return res.status(httpStatus.NOT_FOUND).json({
//         status: 'Not Found',
//         message: 'Recipe not found!',
//       });
//     }

//     // Update fields only if they exist
//     if (title) recipe.title = title;
//     if (ingredients) recipe.ingredients = ingredients;
//     if (instructions) recipe.instructions = instructions;
//     if (video) recipe.videos = video;
//     if (req.file) recipe.image = req.file.filename; // multer stores filename

//     await recipe.save();

//     return res.status(httpStatus.OK).json({
//       status: 'Success',
//       recipeDetails: recipe,
//     });

//   } catch (error) {
//     console.error("❌ Update error:", error);

//     return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
//       status: 'Error',
//       message: 'Failed to update recipe',
//       error: error.message,
//     });
//   }
// };
