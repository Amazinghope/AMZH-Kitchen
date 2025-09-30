import { useState } from 'react';
import { Search, Bell, Menu, User, ChevronDown, LogOut } from "lucide-react";
import { Link } from 'react-router-dom'; // Assuming react-router-dom is used for navigation

export default function Header({ pageTitle = "" }) { // Added pageTitle prop for dynamic titles
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false); // State for profile dropdown

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const handleSignOut = () => {
    // Implement your actual sign-out logic here.
    // This might involve:
    // 1. Clearing authentication tokens (e.g., from localStorage or context).
    // 2. Redirecting the user to a login page.
    console.log("User signing out...");
    // Example: window.location.href = '/login';
  };

  return (
    <header className="bg-slate-800 border-b border-slate-700">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button (for toggling a mobile sidebar/nav, if implemented) */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-400 hover:text-white"
            >
              <span className="sr-only">Open main menu</span>
              <Menu size={24} />
            </button>
          </div>

          {/* Page Title - Added for better context */}
          <h1 className="text-xl font-bold text-white hidden sm:block">
            {pageTitle}
          </h1>

          {/* Search bar */}
          <div className="flex-1 max-w-xs mx-4 lg:mx-0 lg:ml-6"> {/* Adjusted positioning */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="w-5 h-5 text-gray-400" />
              </span>
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-slate-600 rounded-md leading-5 bg-slate-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:placeholder-gray-300 focus:ring-1 focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
                placeholder="Search..." // Changed placeholder for general search
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center ml-auto"> {/* Used ml-auto to push to right */}
            {/* Notifications icon */}
            <button className="p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500">
              <span className="sr-only">View notifications</span>
              <Bell className="h-6 w-6" />
            </button>

            {/* Profile dropdown */}
            <div className="ml-3 relative">
              <div>
                <button
                  onClick={toggleProfileMenu}
                  className="max-w-xs bg-slate-800 flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
                  aria-expanded={isProfileMenuOpen} // Accessibility
                  aria-haspopup="true" // Accessibility
                >
                  <span className="sr-only">Open user menu</span>
                  <img
                    className="h-8 w-8 rounded-full"
                    src="https://ui-avatars.com/api/?background=38bdf8&color=0f172a&bold=true&name=Admin+User"
                    alt="User avatar"
                  />
                  <ChevronDown size={16} className={`ml-1 text-gray-400 transform transition-transform ${isProfileMenuOpen ? 'rotate-180' : 'rotate-0'}`} />
                </button>
              </div>

              {/* Dropdown menu content */}
              {isProfileMenuOpen && (
                <div
                  className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-slate-700 ring-1 ring-black ring-opacity-5 focus:outline-none z-10" // Added z-index
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="user-menu-button"
                  tabIndex="-1"
                >
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-600"
                    role="menuitem"
                    tabIndex="-1"
                  >
                    Your Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-600"
                    role="menuitem"
                    tabIndex="-1"
                  >
                    Settings
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-600"
                    role="menuitem"
                    tabIndex="-1"
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}


// import { useState,  } from 'react';
// import { Search, Bell, Menu, } from "lucide-react"


// export default function Header() {
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//     return (
//         <header className="bg-slate-800 border-b border-slate-700">
//             <div className="px-4 sm:px-6 lg:px-8">
//                 <div className="flex items-center justify-between h-16">
//                     {/* Mobile menu button */}
//                     <div className="lg:hidden">
//                         <button 
//                             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                             className="text-gray-400 hover:text-white"
//                         >
//                             <Menu size={24} />
//                         </button>
//                     </div>

//                     {/* Search bar */}
//                     <div className="hidden lg:block lg:ml-0">
//                         <div className="relative">
//                             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
//                                 <Search className="w-5 h-5 text-gray-400" />
//                             </span>
//                             <input
//                                 type="text"
//                                 className="w-full pl-10 pr-4 py-2 border border-slate-600 rounded-md leading-5 bg-slate-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:placeholder-gray-300 focus:ring-1 focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
//                                 placeholder="Search users..."
//                             />
//                         </div>
//                     </div>
                    
//                     {/* Right side actions */}
//                     <div className="flex items-center">
//                         <div className="flex items-center ml-4 md:ml-6">
//                             <button className="p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500">
//                                 <span className="sr-only">View notifications</span>
//                                 <Bell className="h-6 w-6" />
//                             </button>

//                             {/* Profile dropdown */}
//                             <div className="ml-3 relative">
//                                 <div>
//                                     <button className="max-w-xs bg-slate-800 flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white">
//                                         <span className="sr-only">Open user menu</span>
//                                         <img className="h-8 w-8 rounded-full" src="https://ui-avatars.com/api/?background=38bdf8&color=0f172a&bold=true&name=Admin+User" alt="" />
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </header>
//     );
// }
// import { Search, Bell, Menu,} from 'lucide-react';



// function Header() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="bg-slate-800 border-b border-slate-700">
//       <div className="px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="lg:hidden">
//             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-400 hover:text-white">
//               <Menu size={24} />
//             </button>
//           </div>

//           <div className="hidden lg:block lg:ml-0">
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 flex items-center pl-3">
//                 <Search className="w-5 h-5 text-gray-400" />
//               </span>
//               <input
//                 type="text"
//                 className="w-full pl-10 pr-4 py-2 border border-slate-600 rounded-md leading-5 bg-slate-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
//                 placeholder="Search"
//               />
//             </div>
//           </div>

//           <div className="flex items-center">
//             <button className="p-1 rounded-full text-gray-400 hover:text-white focus:ring-2 ring-offset-2 ring-offset-slate-800 ring-sky-500">
//               <Bell className="h-6 w-6" />
//             </button>

//             <div className="ml-3 relative">
//               <button className="bg-slate-800 max-w-xs rounded-full focus:ring-2 ring-offset-2 ring-offset-slate-800 ring-white">
//                 <img
//                   className="h-8 w-8 rounded-full"
//                   src="https://ui-avatars.com/api/?background=38bdf8&color=0f172a&bold=true&name=Admin+User"
//                   alt=""
//                 />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header
