import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import DashBoard from './Admin/pages/DashBoard';
import User from './Admin/pages/Users';
import Recipes from './Admin/pages/Recipe';
import ContactsAdmin from './Admin/pages/ContactsAdmin';
import AdminLogout from './Admin/pages/AdminLogout';
import UserDashboard from './userDashboard/components/UserDashboard';
import EditUserAdmin from './Admin/pages/EditUserform'
import UserRecipes from './userDashboard/components/Userpages/Recipe';
import RecipeDetails from './userDashboard/components/Userpages/RecipeDetails';
import UsersProfile from './userDashboard/components/Userpages/Profile';
import AddUserForm from './Admin/pages/AddUser';
import UserDetails from './Admin/pages/UserDetails';
import MealPlans from './userDashboard/components/Userpages/MealPlans';
import Setting from './userDashboard/components/Userpages/Settings';
import ViewRecipeDetails from './userDashboard/components/Userpages/ViewRecipe';
import AddRecipe from './userDashboard/components/Userpages/AddRecipe';
import EditRecipeAdmin from './userDashboard/components/Userpages/EditRecipe';
import AdminRecipeDetails from './Admin/pages/RecipeDetails';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './routes/ProtectedRoutes';
import VerifyOtp from './pages/VerifyOtp';

function App() {
  return (
    <Router>
      <Routes>
       
         
        {/* User Dashboard Nested Routing */}
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/user-recipes" element={<UserRecipes />} />
        <Route path="/recipe-detail" element={<RecipeDetails />} />
        <Route path="/user-profile" element={<UsersProfile />} />
        <Route path="/meal-plans" element={<MealPlans />} />
         <Route path="/settings" element={<Setting />} />
         <Route path="/view-recipe-details" element={<ViewRecipeDetails />} />
         <Route path="/add-new-recipe" element={<AddRecipe/>} />
         <Route path="/update-recipe/:id" element={<EditRecipeAdmin />} />
          <Route path="/unauthorized" element={<Unauthorized />} />


        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
         <Route path="/verify-otp" element={<VerifyOtp />} />


         {/* Admin Routes */}
        <Route element = {<ProtectedRoute allowedRoles={["admin"]}/>}>
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/users" element={<User />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/contact" element={<ContactsAdmin />} />
        <Route path="/admin-logout" element={<AdminLogout />} />
        <Route path="/user-details/:id" element={<UserDetails />} />
        <Route path="/recipe-details/:id" element={<AdminRecipeDetails />} />
        <Route path="/update-profile/:id" element={<EditUserAdmin />} />
        <Route path="/register-user" element={<AddUserForm />} />

        </Route>
        
      </Routes>
    </Router>
  );
}

export default App;
