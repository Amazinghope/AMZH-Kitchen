// import { expect } from "chai";
import app from "../../../src/index.js";
import request from 'supertest'
import mongoose from "mongoose";


describe('Recipe Endpoints', () =>{
    let recipeId

    it('it should create recipe /create-recipe', async () =>{
        const response =  await request(app).post("/api/recipe/create-recipe").send({
        title: "Egusi Soup",
        ingredients: ["melon seeds", "palm oil", "fish"],
        instructions: "Cook for 20 minutes",
        image: "https://example.com/egusi.jpg",
        videos: "https://example.com/egusi.mp4",
      })
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('recipe')  
        recipeId = response.body.recipe._id;

    })
})

afterAll(async () => {
  await mongoose.connection.close(); // ✅ Close DB connection
});

