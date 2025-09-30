// src/components/RecipeCard.jsx

import { Edit, Trash2 } from 'lucide-react';

const RecipeCard = ({ recipe, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold text-gray-800">{recipe.title}</h2>
      <p className="text-gray-500">By {recipe.author}</p>
      <p className="text-sm text-gray-400">Published on {recipe.date}</p>
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onEdit(recipe)}
          className="text-blue-500 hover:text-blue-700 transition"
          title="Edit Recipe"
        >
          <Edit size={18} />
        </button>
        <button
          onClick={() => onDelete(recipe.id)}
          className="text-red-500 hover:text-red-700 transition"
          title="Delete Recipe"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;