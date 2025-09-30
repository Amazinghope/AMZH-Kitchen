import { SideBar } from "../components/reuseables/SideBar";
import { SidebarItem } from "../components/SideBarItem";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRecipes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/recipe/get-all-recipe");

      if (res.data && Array.isArray(res.data.recipesDetails)) {
        setRecipes(res.data.recipesDetails);
      } else {
        console.error("Unexpected response format:", res.data);
        setRecipes([]);
      }
    } catch (err) {
      console.error("Error fetching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this recipe?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/recipe/del-recipe/${id}`);
      setRecipes(recipes.filter((recipe) => recipe._id !== id)); // Remove from UI
    } catch (err) {
      console.error("Error deleting recipe:", err);
      alert("Failed to delete recipe");
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  if (loading) return <p>Loading recipes...</p>;

  if (recipes.length === 0) {
    return <p>No recipes found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {recipes.map((recipe) => (
        <div key={recipe._id} className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">{recipe.title}</h2>
          <p className="text-gray-700 text-sm mb-2">{recipe.description}</p>
          <p className="text-gray-500 text-xs mb-4">By: {recipe.author}</p>

          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate(`/recipe-details/${recipe._id}`)}
              className="text-blue-600 hover:underline text-sm"
            >
              View
            </button>
            <button
              onClick={() => navigate(`/update-recipe/${recipe._id}`)}
              className="text-green-600 hover:underline text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(recipe._id)}
              className="text-red-600 hover:underline text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recipes;




// import React, { useState, useEffect,  } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { BookOpen, PlusCircle, Edit, Eye, Trash2, Star } from 'lucide-react';
// import ConfirmModal from '../../userDashboard/components/usermodal/ConfirmModal'; // Assuming ConfirmModal is in src/components
// import axios from 'axios';
// // import { useSelector } from 'react-redux';

// const Recipes = () => {
// // const {token} = useSelector((state) => state.auth)
// const [message, setMessage] = useState('')
// const [recipes, setRecipes] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterTag, setFilterTag] = useState('');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [recipeToDelete, setRecipeToDelete] = useState(null);
//   const [loading, setLoading] = useState(true)


  
//   const filteredRecipes = recipes?.filter(recipe =>
//     recipe?.name?.toLowerCase().includes(searchTerm.toLowerCase()) &&
//     (filterTag === '' || (Array.isArray(recipe.tags) && recipe.tags.some(tag => tag.toLowerCase() === filterTag.toLowerCase())))
//   );
 
//   // Ensure 'recipes' is an array before calling flatMap.
//   const allTags = [...new Set(recipes?.flatMap(recipe => Array.isArray(recipe.tags) ? recipe.tags : []))];
//   const navigate = useNavigate()


//   const GetAllRecipes = async () => {
    
//     try {
//       const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/recipe/get-all-recipe`
//       );
//       if (res.data && Array.isArray(res.data.recipesDetails)) {
//         setRecipes(res.data.recipesDetails || []);
//         setFilterTag(res.data.usersDetails || []);
//       // setError("");
//       } else {
//         console.error("Unexpected response format:", res.data);
//         setRecipes([]);
//       }
//       // setRecipes(res.data.recipeDetails || []) // fallback to [] to avoid undefined errors
      
//     } catch (error) {
//       console.error('Failed to load recipes', error)
//     } finally{
//       setLoading(false)
//     }
//   }

//   useEffect(() =>{
//     console.log("Fetched Recipes:", recipes);

//       GetAllRecipes()
    
//   }, [recipes])

//   const viewRecipe = (id) =>{
//     navigate(`/recipe-details/${id}`)
//       }

//   const updateRecipe = (id) =>{
//     navigate(`/update-recipe/${id}`)

//   }

//   const deleteRecipe = (id) =>{
//   setRecipeToDelete(id);
//     setIsModalOpen(true);
//     const singleRecipe = recipes.find((rcp) => rcp._id === id)
//     setMessage(`Are you sure you want to delete, ${singleRecipe?.title || 'this recipe'} your actions cannot be reversed after deleting`)
//   }
//   // Function to open the confirmation modal
//   const confirmDelete = async() => {
//     try {
//       await axios.delete(`http://localhost:5000/api/user/del-recipe/${recipeToDelete}`,
//               );

//       GetAllRecipes()
//     } catch (error) {
//       console.log(error.message)
//     }
//       };

//   // Function to handle actual deletion after confirmation
//   const handleDelete = () => {
//     if (recipeToDelete !== null) {
//       setRecipes(recipes.filter(recipe => recipe._id !== recipeToDelete));
//       setRecipeToDelete(null); // Clear the recipe to delete
//     }
//     setIsModalOpen(false); // Close the modal
//   };

//   // Function to cancel deletion
//   const cancelDelete = () => {
//     setRecipeToDelete(null);
//     setIsModalOpen(false);
//   };

 

//   return (
//     <div className="p-8">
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
//           {/* Corrected Link path to match your App.jsx */}
//           <Link to="/add-new-recipe" className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md">
//             <PlusCircle size={20} className="mr-2" /> Add New
//           </Link>
//         </div>
//       </div>
       
//        {loading && (<p className="text-center text-lg text-blue-600 mt-10">Loading recipes...</p>
// )}
//       {Array.isArray(filteredRecipes) && filteredRecipes.length === 0 ? (
//         <p className="text-gray-600 text-center text-lg mt-10">No recipes found matching your criteria. Try adjusting your search or filters!</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredRecipes.map((recipe) => (
//             <div key={recipe._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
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
//                     <Star key={i} size={18} fill={i < (recipe.rating || 0) ? "currentColor" : "none"} className="mr-1" />
//                   ))}
//                 </div>
//                 <div className="flex flex-wrap gap-2 mb-3">
//                   {/* Ensure recipe.tags is an array before mapping */}
//                   {Array.isArray(recipe.tags) && recipe.tags.map(tag => (
//                     <span key={tag} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//                 <p className="text-gray-600 text-sm mb-4">
//                   Prep: {recipe.prepTime} | Cook: {recipe.cookTime}
//                 </p>
//                 <div className="flex justify-end gap-3 mt-auto">
//                   {/* Corrected navigate path for View Recipe */}
//                   <button
//                     onClick={() => viewRecipe(recipe._id)}
//                     className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200"
//                     title="View Recipe"
//                   >
//                     <Eye size={18} />
//                   </button>
//                   {/* Corrected navigate path for Edit Recipe */}
//                   <button
//                     onClick={() => updateRecipe(recipe._id)}
//                     className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition-colors duration-200"
//                     title="Edit Recipe"
//                   >
//                     <Edit size={18} />
//                   </button>
//                   <button
//                     onClick={() => confirmDelete(recipe._id)}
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

//       <ConfirmModal
//         isOpen={isModalOpen}
//         message="Are you sure you want to delete this recipe? This action cannot be undone."
//         onConfirm={handleDelete}
//         onCancel={cancelDelete}
//       />
//     </div>
//   );
// };

// export default Recipes;


// import { useState } from "react";
// import Header from "../components/reuseables/Header";
// import { SideBar } from "../components/reuseables/SideBar";
// import { SidebarItem } from "../components/SideBarItem";
// import { Link } from "react-router-dom";
// import { Home, Users, NotebookText, Mail, LogOut, Plus } from 'lucide-react';

// // New components to be created below
// import RecipeForm from "../components/RecipeForm";
// import RecipeCard from "../components/RecipeCard";

// const Recipes = () => {
//   // Using useState to manage the list of recipes
//   const [recipes, setRecipes] = useState([
//     { id: 1, title: "Spaghetti Bolognese", author: "Jane Doe", date: "2025-08-01" },
//     { id: 2, title: "Chicken Curry", author: "John Smith", date: "2025-07-28" },
//   ]);

//   // State to manage which recipe is being edited
//   const [editingRecipe, setEditingRecipe] = useState(null);

//   // CRUD Operations
//   const addRecipe = (newRecipe) => {
//     // Generate a new ID (for a real app, this would come from a database)
//     const newId = recipes.length > 0 ? Math.max(...recipes.map(r => r.id)) + 1 : 1;
//     setRecipes([...recipes, { ...newRecipe, id: newId }]);
//   };

//   const updateRecipe = (updatedRecipe) => {
//     setRecipes(recipes.map(recipe =>
//       recipe.id === updatedRecipe.id ? updatedRecipe : recipe
//     ));
//     setEditingRecipe(null); // Clear editing state after update
//   };

//   const deleteRecipe = (recipeId) => {
//     setRecipes(recipes.filter(recipe => recipe.id !== recipeId));
//   };

//   const selectRecipeForEdit = (recipe) => {
//     setEditingRecipe(recipe);
//   };

//   const cancelEdit = () => {
//     setEditingRecipe(null);
//   };

//   return (
//     <div className="flex bg-gray-900 min-h-screen">
//       <SideBar>
//         <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" active /></Link>
//         <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link>
//         <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
//         <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" /> </Link>
//         <hr className="my-3 border-slate-700" />
//         <Link to={'/admin-logout'}> <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
//       </SideBar>

//       <div className="flex-1 transition-all ml-20 lg:ml-64 p-8">
//         <Header />
//         <h1 className="text-3xl font-bold text-blue-900 mb-4">All Recipes</h1>
        
//         {/* Add/Edit Recipe Form */}
//         <div className="mb-8">
//           <button
//             onClick={() => setEditingRecipe({ title: "", author: "", date: "" })}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center"
//           >
//             <Plus size={18} className="mr-2" /> Add New Recipe
//           </button>
//           {editingRecipe && (
//             <RecipeForm
//               onSubmit={editingRecipe.id ? updateRecipe : addRecipe}
//               initialData={editingRecipe}
//               onCancel={cancelEdit}
//             />
//           )}
//         </div>

//         {/* Recipes Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {recipes.map((recipe) => (
//             <RecipeCard
//               key={recipe.id}
//               recipe={recipe}
//               onEdit={selectRecipeForEdit}
//               onDelete={deleteRecipe}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Recipes;

// import Header from "../components/reuseables/Header"
// import { SideBar } from "../components/reuseables/SideBar";
// import { SidebarItem } from "../components/SideBarItem";
// import { Link } from "react-router-dom";
// import {Home,Users,NotebookText,Mail, LogOut,} from 'lucide-react';

// const Recipes = () => {
//   const recipes = [
//     { title: "Spaghetti Bolognese", author: "Jane Doe", date: "2025-08-01" },
//     { title: "Chicken Curry", author: "John Smith", date: "2025-07-28" },
//   ];

//   return (
//     <div>
//               <SideBar>
//      <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" active /></Link>
//        <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link> 
//         <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
//         <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" /> </Link>
//         <hr className="my-3 border-slate-700" />
//        <Link to={'/admin-logout'}>  <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
//       </SideBar>

    
//     <div className="flex-1 transition-all ml-20 lg:ml-64 ">
//         <Header/>
//       <h1 className="text-3xl font-bold text-blue-900 mb-4">All Recipes</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {recipes.map((recipe, i) => (
//           <div key={i} className="bg-white rounded-xl p-5 shadow hover:shadow-lg transition">
//             <h2 className="text-xl font-semibold text-gray-800">{recipe.title}</h2>
//             <p className="text-gray-500">By {recipe.author}</p>
//             <p className="text-sm text-gray-400">Published on {recipe.date}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//     </div>
//   );
// };

// export default Recipes;
