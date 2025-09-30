import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Utensils, Tag, Star, Clock } from 'lucide-react';

const AddRecipe = ({ setRecipes }) => {
  const navigate = useNavigate();
  const [newRecipe, setNewRecipe] = useState({
    name: '',
    description: '',
    ingredients: '', // Will be a string, split by newline for display
    instructions: '', // Will be a string, split by newline for display
    prepTime: '',
    cookTime: '',
    tags: '', // Will be a comma-separated string, split into array for storage
    rating: 0,
    imageUrl: '',
  });

  // Handles changes for all text/input fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRecipe(prev => ({ ...prev, [name]: value }));
  };

  // Handles changing the star rating
  const handleRatingChange = (newRating) => {
    setNewRecipe(prev => ({ ...prev, rating: newRating }));
  };

  // Handles form submission to add the new recipe
  const handleSubmit = (e) => {
    e.preventDefault();
    const recipeToAdd = {
      ...newRecipe,
      id: Date.now(), // Simple unique ID generation (in a real app, this would come from a database)
      // Convert comma-separated tags string to an array
      tags: newRecipe.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
      rating: parseInt(newRecipe.rating, 10), // Ensure rating is a number
    };

    // Update the global recipes state
    setRecipes(prevRecipes => [...prevRecipes, recipeToAdd]);
    alert('Recipe added successfully!'); // Use custom modal for this in production
    navigate('/user-recipes'); // Redirect back to My Recipes list after adding
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <PlusCircle className="mr-3 text-blue-600" size={36} /> Add New Recipe
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Recipe Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Recipe Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={newRecipe.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              id="description"
              name="description"
              value={newRecipe.description}
              onChange={handleChange}
              rows="3"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            ></textarea>
          </div>

          {/* Ingredients */}
          <div>
            <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700 mb-1">Ingredients (one per line)</label>
            <textarea
              id="ingredients"
              name="ingredients"
              value={newRecipe.ingredients}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              placeholder="e.g., 2 chicken breasts&#10;1 onion&#10;1 cup rice" // &#10; for newline in placeholder
              required
            ></textarea>
          </div>

          {/* Instructions */}
          <div>
            <label htmlFor="instructions" className="block text-sm font-medium text-gray-700 mb-1">Instructions (one step per line)</label>
            <textarea
              id="instructions"
              name="instructions"
              value={newRecipe.instructions}
              onChange={handleChange}
              rows="6"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
            ></textarea>
          </div>

          {/* Prep Time & Cook Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700 mb-1">Prep Time (e.g., 20 min)</label>
              <input
                type="text"
                id="prepTime"
                name="prepTime"
                value={newRecipe.prepTime}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              />
            </div>
            <div>
              <label htmlFor="cookTime" className="block text-sm font-medium text-gray-700 mb-1">Cook Time (e.g., 45 min)</label>
              <input
                type="text"
                id="cookTime"
                name="cookTime"
                value={newRecipe.cookTime}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated, e.g., Dinner, Italian)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={newRecipe.tags}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            />
          </div>

          {/* Rating */}
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={24}
                  className={`cursor-pointer ${star <= newRecipe.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                  onClick={() => handleRatingChange(star)}
                />
              ))}
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              value={newRecipe.imageUrl}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              placeholder="e.g., https://example.com/my-recipe.jpg"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('/user-recipes')}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 shadow-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
            >
              <PlusCircle size={20} className="inline-block mr-2" /> Add Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
