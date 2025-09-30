import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Utensils, Tag, Star, Clock, ChevronLeft, Edit, Share2 } from 'lucide-react';

const ViewRecipeDetails = ({ recipes }) => {
  const { id } = useParams(); // Get the recipe ID from the URL parameter
  const navigate = useNavigate();
  // Find the recipe in the global recipes array using the ID
  const recipe = recipes.find(r => r.id === parseInt(id));

  // If recipe is not found, display a message and offer to go back
  if (!recipe) {
    return (
      <div className="p-8 text-center text-gray-600">
        <h1 className="text-4xl font-bold mb-4">Recipe Not Found</h1>
        <p className="text-lg mb-8">The recipe you are looking for does not exist or has been deleted.</p>
        <button
          onClick={() => navigate('/my-recipes')}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          <ChevronLeft size={20} className="inline-block mr-2" /> Back to My Recipes
        </button>
      </div>
    );
  }

  // Split ingredients and instructions by newline for proper list rendering
  const ingredientsList = Array.isArray(recipe.ingredients) ? recipe.ingredients : recipe.ingredients.split('\n').filter(item => item.trim() !== '');
  const instructionsList = Array.isArray(recipe.instructions) ? recipe.instructions : recipe.instructions.split('\n').filter(item => item.trim() !== '');

  return (
    <div className="p-8">
      {/* Header with Back Button, Title, and Action Buttons */}
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate('/my-recipes')}
          className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors duration-200 mr-4"
          title="Back to My Recipes"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-4xl font-bold text-gray-800 flex-grow">{recipe.name}</h1>
        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/my-recipes/edit/${recipe.id}`)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 shadow-md flex items-center"
            title="Edit Recipe"
          >
            <Edit size={20} className="mr-2" /> Edit
          </button>
          <button
            onClick={() => alert('Share functionality coming soon!')} // Placeholder for share action
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-200 shadow-md flex items-center"
            title="Share Recipe"
          >
            <Share2 size={20} className="mr-2" /> Share
          </button>
        </div>
      </div>

      {/* Main Recipe Content Layout */}
      <div className="bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recipe Image and Metadata Column */}
        <div className="lg:col-span-1 flex flex-col items-center">
          <img
            src={recipe.imageUrl || "https://placehold.co/400x300/E0F2F7/2C5282?text=Recipe+Image"}
            alt={recipe.name}
            className="w-full h-64 object-cover rounded-lg shadow-md mb-6"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/E0F2F7/2C5282?text=Recipe+Image"; }}
          />
          <div className="w-full space-y-3 text-gray-700">
            <p className="flex items-center text-lg"><Clock size={20} className="mr-2 text-blue-500" /> Prep Time: <span className="font-semibold ml-1">{recipe.prepTime}</span></p>
            <p className="flex items-center text-lg"><Clock size={20} className="mr-2 text-green-500" /> Cook Time: <span className="font-semibold ml-1">{recipe.cookTime}</span></p>
            <div className="flex items-center text-lg">
              <Star size={20} className="mr-2 text-yellow-500" /> Rating:
              <div className="flex ml-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={20} fill={i < recipe.rating ? "currentColor" : "none"} className="text-yellow-500" />
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {recipe.tags.map(tag => (
                <span key={tag} className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full flex items-center">
                  <Tag size={16} className="mr-1" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recipe Description, Ingredients, and Instructions Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <p className="text-gray-700 text-lg leading-relaxed">{recipe.description}</p>

          {/* Ingredients List */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
              <Utensils size={24} className="mr-2 text-orange-500" /> Ingredients
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {ingredientsList.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Instructions List */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
              <BookOpen size={24} className="mr-2 text-indigo-500" /> Instructions
            </h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-2">
              {instructionsList.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRecipeDetails;
