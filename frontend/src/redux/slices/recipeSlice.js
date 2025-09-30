// // import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// // import axios from "axios";

// // // Get Authenticated recipe from localstorage

// // const storedRecipe = localStorage.getItem('recipe')

// // src/features/recipe/recipeSlice.js
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// // Fetch recipes from backend
// export const fetchRecipes = createAsyncThunk(
//   "recipe/fetchRecipes",
//   async (_, thunkApi) => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/recipe/get-all-recipe");
//       return res.data.recipeDetails; // Adjust according to your backend response
//     } catch (e) {
//       return thunkApi.rejectWithValue(
//         e.response?.data?.message || "Failed to fetch recipes"
//       );
//     }
//   }
// );

// const recipeSlice = createSlice({
//   name: "recipe",
//   initialState: {
//     recipes: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {
//     clearRecipes(state) {
//       state.recipes = [];
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchRecipes.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchRecipes.fulfilled, (state, action) => {
//         state.loading = false;
//         state.recipes = action.payload;
//       })
//       .addCase(fetchRecipes.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { clearRecipes } = recipeSlice.actions;
// export default recipeSlice.reducer;
