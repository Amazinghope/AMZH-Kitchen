import SideNav from '../components/SideNav';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Clock, Sparkles, Star, Heart, PlusCircle, Search, CalendarDays, Eye
} from 'lucide-react';

const UserDashboard = () => {
  return (
  <div>
    <SideNav/>
     <div className="p-8 ml-72">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <LayoutDashboard className="mr-3 text-blue-600" size={36} /> Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Recent Activity Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <Clock className="mr-2 text-green-500" size={24} /> Recent Activity
          </h2>
          <ul className="space-y-3 text-gray-600">
            <li><span className="font-medium">Added:</span> Chicken Stir-fry recipe</li>
            <li><span className="font-medium">Viewed:</span> Classic Lasagna</li>
            <li><span className="font-medium">Planned:</span> Week 3 Meal Plan</li>
            <li><span className="font-medium">Rated:</span> Spicy Tacos (5 stars)</li>
          </ul>
        </div>

        {/* Quick Links Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <Sparkles className="mr-2 text-purple-500" size={24} /> Quick Actions
          </h2>
          <div className="space-y-3">
            <Link to="/recipes" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
              <PlusCircle className="mr-2" size={20} /> Add New Recipe
            </Link>
            <Link to="/view-recipe-details" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
              <Search className="mr-2" size={20} /> Discover New Recipes
            </Link>
            <Link to="/meal-plans" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
              <CalendarDays className="mr-2" size={20} /> Create Meal Plan
            </Link>
          </div>
        </div>

        {/* Recipe Statistics Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <Star className="mr-2 text-yellow-500" size={24} /> Your Stats
          </h2>
          <div className="grid grid-cols-2 gap-4 text-gray-600">
            <div>
              <p className="text-4xl font-bold text-blue-600">42</p>
              <p>Recipes Saved</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">7</p>
              <p>Meal Plans</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">12</p>
              <p>Recipes Rated</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">3</p>
              <p>New this Week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Recipe Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
          <Heart className="mr-2 text-pink-500" size={24} /> Recipe of the Day
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src="https://placehold.co/300x200/E0F2F7/2C5282?text=Delicious+Dish"
            alt="Recipe of the Day"
            className="w-full md:w-1/3 rounded-lg shadow-md"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x200/E0F2F7/2C5282?text=Recipe+Image"; }}
          />
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-blue-700 mb-2">Mediterranean Quinoa Salad</h3>
            <p className="text-gray-600 mb-4">
              A refreshing and healthy salad packed with flavor from fresh vegetables, herbs, and a zesty lemon dressing. Perfect for a light lunch or side dish.
            </p>
            <div className="flex items-center text-yellow-500 mb-2">
              <Star size={18} fill="currentColor" className="mr-1" />
              <Star size={18} fill="currentColor" className="mr-1" />
              <Star size={18} fill="currentColor" className="mr-1" />
              <Star size={18} fill="currentColor" className="mr-1" />
              <Star size={18} className="mr-2" /> (4.5 stars)
            </div>
            <Link to="/my-recipes/mediterranean-quinoa-salad" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
              View Recipe <Eye size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
   
  );
};

export default UserDashboard;


// // src/userDashboard/UserDashboard.jsx
// import { Routes, Route } from 'react-router-dom';
// import SideNav from './SideNav';
// import UserProfile from './Userpages/Profile';
// import UserRecipes from './Userpages/Recipe';
// import RecipeDetails from './Userpages/RecipeDetails';
// import ProHeader from './ProHeader';

// const UserDashboard = () => {
//   return (
//     <div className="flex min-h-screen">
//       <ProHeader/>
//       <SideNav />
//       <div className="flex-1 p-4 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
//         <Routes>
//           <Route path="/" element={<UserProfile />} />
//           <Route path="recipes" element={<UserRecipes />} />
//           <Route path="recipes/:id" element={<RecipeDetails />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default UserDashboard;
