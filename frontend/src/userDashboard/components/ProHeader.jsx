import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Bell, UserCircle, Search, Menu } from 'lucide-react';

const ProHeader = ({ isSidebarCollapsed, toggleSidebar }) => {
  const location = useLocation();

  // Function to get the current page title based on the path
  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/':
        return 'Dashboard';
      case '/my-recipes':
        return 'My Recipes';
      case '/discover':
        return 'Discover Recipes';
      case '/meal-plans':
        return 'Meal Plans';
      case '/profile':
        return 'My Profile';
      case '/settings':
        return 'Settings';
      default:
        // Handle potential nested routes or unknown paths
        if (pathname.startsWith('/my-recipes/')) return 'Recipe Details';
        return 'RecipeApp';
    }
  };

  const currentPageTitle = getPageTitle(location.pathname);

  return (
    <header
      className={`
        flex items-center justify-between
        h-16 bg-white shadow-md
        px-6 py-3
        rounded-bl-lg
        transition-all duration-300 ease-in-out
        ${isSidebarCollapsed ? 'ml-0' : 'ml-0'} /* Margin is handled by parent main tag */
      `}
    >
      {/* Mobile Menu Button (visible when sidebar is collapsed on smaller screens) */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden p-2 rounded-full hover:bg-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Toggle sidebar"
      >
        <Menu size={24} />
      </button>

      {/* Page Title */}
      <h1 className="text-2xl font-bold text-gray-800 flex-grow text-center lg:text-left">
        {currentPageTitle}
      </h1>

      {/* Right-aligned icons */}
      <div className="flex items-center space-x-4">
        {/* Search Icon (optional, if you want a global search here) */}
        <button
          className="p-2 rounded-full hover:bg-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          title="Search"
          onClick={() => alert('Global Search functionality coming soon!')}
        >
          <Search size={22} />
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-full hover:bg-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          title="Notifications"
          onClick={() => alert('No new notifications.')}
        >
          <Bell size={22} />
          {/* Example notification badge */}
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* User Profile */}
        <Link to="/profile" className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors duration-200">
          <UserCircle size={28} className="text-blue-500" />
          <span className="font-medium hidden md:inline">John Doe</span>
        </Link>
      </div>
    </header>
  );
};

export default ProHeader;


// const ProHeader = () => {
//   return (
//     <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
//       <h2 className="text-lg font-semibold text-gray-800">User Profile</h2>
//       <p className="text-sm text-gray-600">Welcome back, Hope 👋</p>
//     </div>
//   );
// };

// export default ProHeader;
