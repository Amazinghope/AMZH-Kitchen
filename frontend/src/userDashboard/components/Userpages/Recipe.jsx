import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, PlusCircle, Edit, Eye, Trash2, Star } from 'lucide-react';
import ConfirmModal from '../usermodal/ConfirmModal'; // Assuming ConfirmModal is in src/components
import SideNav from '../../components/SideNav';


const UserRecipes = () => {
const [recipes, setRecipes] = useState([
    { id: 1, name: 'Spicy Chicken Tacos', tags: ['Mexican', 'Dinner'], rating: 5, prepTime: '20 min', cookTime: '25 min', imageUrl: 'https://placehold.co/150x100/FEE2E2/991B1B?text=Tacos' },
    { id: 2, name: 'Vegetable Lasagna', tags: ['Italian', 'Vegetarian'], rating: 4, prepTime: '30 min', cookTime: '45 min', imageUrl: 'https://placehold.co/150x100/DBEAFE/1E40AF?text=Lasagna' },
    { id: 3, name: 'Quick Oatmeal', tags: ['Breakfast', 'Healthy'], rating: 3, prepTime: '5 min', cookTime: '5 min', imageUrl: 'https://placehold.co/150x100/D1FAE5/065F46?text=Oatmeal' },
    { id: 4, name: 'Lemon Herb Salmon', tags: ['Seafood', 'Healthy'], rating: 5, prepTime: '15 min', cookTime: '20 min', imageUrl: 'https://placehold.co/150x100/FCE7F3/9D174D?text=Salmon' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recipeToDelete, setRecipeToDelete] = useState(null);


  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterTag === '' || (Array.isArray(recipe.tags) && recipe.tags.some(tag => tag.toLowerCase() === filterTag.toLowerCase())))
  );
  // Ensure 'recipes' is an array before calling flatMap.
  const allTags = [...new Set(recipes.flatMap(recipe => Array.isArray(recipe.tags) ? recipe.tags : []))];


  // Function to open the confirmation modal
  const confirmDelete = (id) => {
    setRecipeToDelete(id);
    setIsModalOpen(true);
  };

  // Function to handle actual deletion after confirmation
  const handleDelete = () => {
    if (recipeToDelete !== null) {
      setRecipes(recipes.filter(recipe => recipe.id !== recipeToDelete));
      setRecipeToDelete(null); // Clear the recipe to delete
    }
    setIsModalOpen(false); // Close the modal
  };

  // Function to cancel deletion
  const cancelDelete = () => {
    setRecipeToDelete(null);
    setIsModalOpen(false);
  };

  return (

   <div>
   <SideNav/>
    <div className="p-8 ml-72">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <BookOpen className="mr-3 text-blue-600" size={36} /> My Recipes
      </h1>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex-grow w-full md:w-auto">
          <input
            type="text"
            placeholder="Search recipes..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
          >
            <option value="">All Categories</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
          {/* Corrected Link path to match your App.jsx */}
          <Link to="/add-new-recipe" className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md">
            <PlusCircle size={20} className="mr-2" /> Add New
          </Link>
        </div>
      </div>

      {filteredRecipes.length === 0 ? (
        <p className="text-gray-600 text-center text-lg mt-10">No recipes found matching your criteria. Try adjusting your search or filters!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <div key={recipe.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <img
                src={recipe.imageUrl}
                alt={recipe.name}
                className="w-full h-48 object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x200/E0F2F7/2C5282?text=Recipe+Image"; }}
              />
              <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.name}</h3>
                <div className="flex items-center text-yellow-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill={i < recipe.rating ? "currentColor" : "none"} className="mr-1" />
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {/* Ensure recipe.tags is an array before mapping */}
                  {Array.isArray(recipe.tags) && recipe.tags.map(tag => (
                    <span key={tag} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  Prep: {recipe.prepTime} | Cook: {recipe.cookTime}
                </p>
                <div className="flex justify-end gap-3 mt-auto">
                  {/* Corrected navigate path for View Recipe */}
                  <button
                    onClick={() => navigate(`/view-recipe-details/${recipe.id}`)}
                    className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200"
                    title="View Recipe"
                  >
                    <Eye size={18} />
                  </button>
                  {/* Corrected navigate path for Edit Recipe */}
                  <button
                    onClick={() => navigate(`/edit-recipe/${recipe.id}`)}
                    className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition-colors duration-200"
                    title="Edit Recipe"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => confirmDelete(recipe.id)}
                    className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors duration-200"
                    title="Delete Recipe"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={isModalOpen}
        message="Are you sure you want to delete this recipe? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={cancelDelete}
      />
    </div>
   </div>
  );
};

export default UserRecipes;


// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { BookOpen, PlusCircle, Edit, Eye, Trash2, Filter, Star} from 'lucide-react';
// import SideNav from '../../components/SideNav';
// const UserRecipes = () => {
//   const [recipes, setRecipes] = useState([
//     { id: 1, name: 'Spicy Chicken Tacos', tags: ['Mexican', 'Dinner'], rating: 5, prepTime: '20 min', cookTime: '25 min', imageUrl: 'https://placehold.co/150x100/FEE2E2/991B1B?text=Tacos' },
//     { id: 2, name: 'Vegetable Lasagna', tags: ['Italian', 'Vegetarian'], rating: 4, prepTime: '30 min', cookTime: '45 min', imageUrl: 'https://placehold.co/150x100/DBEAFE/1E40AF?text=Lasagna' },
//     { id: 3, name: 'Quick Oatmeal', tags: ['Breakfast', 'Healthy'], rating: 3, prepTime: '5 min', cookTime: '5 min', imageUrl: 'https://placehold.co/150x100/D1FAE5/065F46?text=Oatmeal' },
//     { id: 4, name: 'Lemon Herb Salmon', tags: ['Seafood', 'Healthy'], rating: 5, prepTime: '15 min', cookTime: '20 min', imageUrl: 'https://placehold.co/150x100/FCE7F3/9D174D?text=Salmon' },
//   ]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterTag, setFilterTag] = useState('');

//   const filteredRecipes = recipes.filter(recipe =>
//     recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
//     (filterTag === '' || recipe.tags.some(tag => tag.toLowerCase() === filterTag.toLowerCase()))
//   );

//   const allTags = [...new Set(recipes.flatMap(recipe => recipe.tags))];

//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this recipe?")) {
//       setRecipes(recipes.filter(recipe => recipe.id !== id));
//     }
//   };

//   return (
//     <div>
//       <SideNav/>
//       <div className="p-8 ml-72">
//       <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
//         <BookOpen className="mr-3 text-blue-600" size={36} /> My Recipes
//       </h1>

//       <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
//         <div className="flex-grow w-full md:w-auto">
//           <input
//             type="text"
//             placeholder="Search recipes..."
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//         <div className="flex items-center gap-2 w-full md:w-auto">
//           <select
//             className="p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
//             value={filterTag}
//             onChange={(e) => setFilterTag(e.target.value)}
//           >
//             <option value="">All Categories</option>
//             {allTags.map(tag => (
//               <option key={tag} value={tag}>{tag}</option>
//             ))}
//           </select>
//           <Link to="/my-recipes/add" className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md">
//             <PlusCircle size={20} className="mr-2" /> Add New
//           </Link>
//         </div>
//       </div>

//       {filteredRecipes.length === 0 ? (
//         <p className="text-gray-600 text-center text-lg mt-10">No recipes found matching your criteria. Try adjusting your search or filters!</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredRecipes.map((recipe) => (
//             <div key={recipe.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
//               <img
//                 src={recipe.imageUrl}
//                 alt={recipe.name}
//                 className="w-full h-48 object-cover"
//                 onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x200/E0F2F7/2C5282?text=Recipe+Image"; }}
//               />
//               <div className="p-5 flex-grow flex flex-col">
//                 <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.name}</h3>
//                 <div className="flex items-center text-yellow-500 mb-3">
//                   {Array.from({ length: 5 }).map((_, i) => (
//                     <Star key={i} size={18} fill={i < recipe.rating ? "currentColor" : "none"} className="mr-1" />
//                   ))}
//                 </div>
//                 <div className="flex flex-wrap gap-2 mb-3">
//                   {recipe.tags.map(tag => (
//                     <span key={tag} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//                 <p className="text-gray-600 text-sm mb-4">
//                   Prep: {recipe.prepTime} | Cook: {recipe.cookTime}
//                 </p>
//                 <div className="flex justify-end gap-3 mt-auto">
//                   <button className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200" title="View Recipe">
//                     <Eye size={18} />
//                   </button>
//                   <button className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition-colors duration-200" title="Edit Recipe">
//                     <Edit size={18} />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(recipe.id)}
//                     className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors duration-200"
//                     title="Delete Recipe"
//                   >
//                     <Trash2 size={18} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>

//     </div>  );
// };

// export default UserRecipes;




