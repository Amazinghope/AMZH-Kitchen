import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation for active link styling
import { User, BookOpen, Search, CalendarDays, Settings, LogOut, ChevronLeft, ChevronRight, Home } from 'lucide-react';

const SideNav = ({ onCollapse }) => {
  // Initialize collapsed state based on screen size for responsiveness
  const [collapsed, setCollapsed] = useState(window.innerWidth < 768); // Collapsed by default on small screens
  const location = useLocation(); // Hook to get current URL path

  // Effect to handle initial collapse state and window resize
  useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth < 768); // Collapse if window width is less than md breakpoint
    };

    window.addEventListener('resize', handleResize);
    // Call onCollapse initially to inform parent component
    onCollapse && onCollapse(collapsed);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [collapsed, onCollapse]); // Dependency array includes collapsed and onCollapse

  const toggleCollapse = () => {
    const newCollapsedState = !collapsed;
    setCollapsed(newCollapsedState);
    onCollapse && onCollapse(newCollapsedState); // Notify parent component of collapse state change
  };

  // Navigation items configuration
  const navItems = [
    { path: '/user-dashboard', icon: Home, label: 'Dashboard' },
    { path: '/user-recipes', icon: BookOpen, label: 'My Recipes' },
    { path: '/recipe-details', icon: Search, label: 'Discover' },
    { path: '/meal-plans', icon: CalendarDays, label: 'Meal Plans' },
    { path: '/user-profile', icon: User, label: 'Profile' },
  ];

  return (
    <aside
      className={`
        h-screen
        ${collapsed ? 'w-20' : 'w-64'}
        bg-gradient-to-br from-blue-800 to-indigo-900
        text-white
        fixed top-0 left-0
        transition-all duration-300 ease-in-out
        shadow-lg z-50
        flex flex-col
        rounded-r-lg
      `}
    >
      {/* App Logo/Title */}
      <div className={`
        p-4 flex items-center justify-center
        ${collapsed ? 'h-16' : 'h-20'}
        border-b border-blue-700
        transition-all duration-300 ease-in-out
      `}>
        {!collapsed ? (
          <h1 className="text-3xl font-extrabold text-blue-100 tracking-wide">
            RecipeApp
          </h1>
        ) : (
          <BookOpen className="text-blue-100" size={28} />
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-grow mt-4 px-2 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`
              flex items-center
              ${collapsed ? 'justify-center px-0' : 'px-4'}
              py-3 rounded-lg
              text-lg font-medium
              hover:bg-blue-700 hover:text-blue-100
              transition-colors duration-200 ease-in-out
              group
              ${location.pathname === item.path ? 'bg-blue-700 text-blue-100 shadow-md' : 'text-blue-200'}
            `}
          >
            <item.icon size={24} className={`${collapsed ? '' : 'mr-3'}`} />
            {!collapsed && (
              <span className="whitespace-nowrap overflow-hidden text-ellipsis">
                {item.label}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Settings and Logout */}
      <div className="mt-auto p-2 border-t border-blue-700">
        <Link
          to="/settings"
          className={`
            flex items-center
            ${collapsed ? 'justify-center px-0' : 'px-4'}
            py-3 rounded-lg
            text-lg font-medium
            hover:bg-blue-700 hover:text-blue-100
            transition-colors duration-200 ease-in-out
            group
            ${location.pathname === '/settings' ? 'bg-blue-700 text-blue-100 shadow-md' : 'text-blue-200'}
          `}
        >
          <Settings size={24} className={`${collapsed ? '' : 'mr-3'}`} />
          {!collapsed && (
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              Settings
            </span>
          )}
        </Link>
        <div
          onClick={() => { /* Handle logout logic here */ alert('Logging out...'); }}
          className={`
            flex items-center
            ${collapsed ? 'justify-center px-0' : 'px-4'}
            py-3 rounded-lg
            text-lg font-medium
            text-red-300 hover:bg-red-700 hover:text-white
            cursor-pointer
            transition-colors duration-200 ease-in-out
            group mt-2
          `}
        >
          <LogOut size={24} className={`${collapsed ? '' : 'mr-3'}`} />
          {!collapsed && (
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              Logout
            </span>
          )}
        </div>
      </div>

      {/* Collapse Button */}
      <button
        onClick={toggleCollapse}
        className={`
          absolute -right-4 top-1/2 -translate-y-1/2
          bg-blue-700 hover:bg-blue-600
          text-white
          p-2 rounded-full
          shadow-lg
          transition-all duration-300 ease-in-out
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75
        `}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
    </aside>
  );
};

export default SideNav;


// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { User, BookOpen, LogOut } from 'lucide-react';

// const SideNav = ({ onCollapse }) => {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <aside className={`h-screen ${collapsed ? 'w-16' : 'w-64'} bg-blue-900 text-white fixed transition-all duration-300`}>
//       <button
//         onClick={() => {
//           setCollapsed(!collapsed);
//           onCollapse && onCollapse(!collapsed);
//         }}
//         className="p-3 hover:bg-blue-700 w-full text-xl"
//       >
//         ☰
//       </button>
//       <nav className="mt-4 space-y-4 px-4">
//         <Link to="/" className="flex items-center gap-2 hover:text-blue-300">
//           <User /> {!collapsed && <span>Profile</span>}
//         </Link>
//         <Link to="/recipes" className="flex items-center gap-2 hover:text-blue-300">
//           <BookOpen /> {!collapsed && <span>Recipes</span>}
//         </Link>
//         <div className="flex items-center gap-2 hover:text-red-400 cursor-pointer">
//           <LogOut /> {!collapsed && <span>Logout</span>}
//         </div>
//       </nav>
//     </aside>
//   );
// };

// export default SideNav;
