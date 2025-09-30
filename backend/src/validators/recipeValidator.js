import Joi from "joi";

const createRecipeSchemaValidor = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    ingredients: Joi.string().min(2).required(),
    instructions: Joi.string().min(2),
    videos: Joi.string().required(),
    userId: Joi.string().required()

});

const updateRecipeSchemaValidator = Joi.object({
    title: Joi.string().min(3).max(100),
    ingredients: Joi.string().min(2).required(),
    instructions: Joi.string().min(10),
    videos: Joi.string().required()

});


export {createRecipeSchemaValidor, updateRecipeSchemaValidator};