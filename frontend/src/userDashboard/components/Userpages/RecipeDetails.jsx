import React, { useState } from 'react';
import {
  Search, Sparkles, Filter, Eye, Star
} from 'lucide-react';
import SideNav from '../../components/SideNav';

const RecipeDetails = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Snacks', 'Healthy', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Quick & Easy', 'International'];
  const featuredRecipes = [
    { id: 1, name: 'Classic Margherita Pizza', description: 'A timeless Italian classic with fresh basil and mozzarella.', imageUrl: 'https://placehold.co/300x200/F0F9FF/0B69AB?text=Pizza', category: 'Dinner', rating: 4.8 },
    { id: 2, name: 'Spicy Thai Green Curry', description: 'A vibrant and aromatic curry with coconut milk and fresh vegetables.', imageUrl: 'https://placehold.co/300x200/FFF7ED/C2410C?text=Curry', category: 'International', rating: 4.5 },
    { id: 3, name: 'Blueberry Pancakes', description: 'Fluffy pancakes bursting with fresh blueberries, perfect for breakfast.', imageUrl: 'https://placehold.co/300x200/ECFDF5/059669?text=Pancakes', category: 'Breakfast', rating: 4.2 },
    { id: 4, name: 'Vegan Lentil Soup', description: 'Hearty and nutritious lentil soup, a comforting plant-based meal.', imageUrl: 'https://placehold.co/300x200/FEF2F2/DC2626?text=Soup', category: 'Vegan', rating: 4.7 },
  ];

  const filteredFeaturedRecipes = featuredRecipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'All' || selectedCategory === '' || recipe.category.toLowerCase() === selectedCategory.toLowerCase())
  );

  return (
    <div> 
      <SideNav/>
    <div className="p-8 ml-72">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <Search className="mr-3 text-blue-600" size={36} /> Discover Recipes
      </h1>

      <div className="mb-8 bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Find Your Next Favorite Meal</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by recipe name, ingredient..."
            className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <button className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md flex items-center justify-center">
            <Filter size={20} className="mr-2 md:mr-0 lg:mr-2" />
            <span className="hidden md:inline-block lg:inline-block">Filter</span>
          </button>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <Sparkles className="mr-2 text-yellow-500" size={28} /> Featured Recipes
      </h2>
      {filteredFeaturedRecipes.length === 0 ? (
        <p className="text-gray-600 text-center text-lg mt-10">No featured recipes found matching your criteria.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFeaturedRecipes.map((recipe) => (
            <div key={recipe.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <img
                src={recipe.imageUrl}
                alt={recipe.name}
                className="w-full h-48 object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x200/E0F2F7/2C5282?text=Recipe+Image"; }}
              />
              <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.name}</h3>
                <p className="text-gray-600 text-sm mb-3 flex-grow">{recipe.description}</p>
                <div className="flex items-center text-yellow-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill={i < recipe.rating ? "currentColor" : "none"} className="mr-1" />
                  ))}
                  <span className="text-gray-600 ml-1">({recipe.rating})</span>
                </div>
                <div className="flex justify-between items-center mt-auto">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {recipe.category}
                  </span>
                  <button className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200" title="View Recipe">
                    <Eye size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  );
};

export default RecipeDetails;


// import { useParams, Link } from 'react-router-dom';

// const recipes = {
//   1: { title: 'Jollof Rice', content: 'Ingredients: Rice, tomatoes, pepper, spices. Method: Cook rice in tomato stew...' },
//   2: { title: 'Egusi Soup', content: 'Ingredients: Egusi, palm oil, vegetables, meat. Method: Fry egusi, add meat, simmer...' },
//   3: { title: 'Moi Moi', content: 'Ingredients: Beans, pepper, onions, oil. Method: Blend and steam in wraps...' },
// };

// const RecipeDetails = () => {
//   const { id } = useParams();
//   const recipe = recipes[id];

//   if (!recipe) return <p>Recipe not found.</p>;

//   return (
//     <div>
//       <Link to="/recipes" className="text-blue-600 dark:text-blue-300">&larr; Back to recipes</Link>
//       <h2 className="text-2xl font-bold mt-2">{recipe.title}</h2>
//       <p className="mt-4">{recipe.content}</p>
//     </div>
//   );
// };

// export default RecipeDetails;
