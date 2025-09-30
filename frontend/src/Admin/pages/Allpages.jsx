const Dashboard = () => {
  return (
    <div className="ml-64 p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-blue-900">Welcome to the Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-700">Total Users</h2>
          <p className="text-3xl font-bold text-blue-800">1,203</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-700">Published Recipes</h2>
          <p className="text-3xl font-bold text-green-700">325</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-700">Messages</h2>
          <p className="text-3xl font-bold text-red-600">45</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;






// import React, { useState, createContext, useContext } from 'react';
// import {
//   Home,
//   Users,
//   NotebookText,
//   Mail,
//   LogOut,
//   ChevronFirst,
//   ChevronLast,
//   MoreVertical,
//   Search,
//   Bell,
//   Menu,
// } from 'lucide-react';

// const SidebarContext = createContext();

// function SideBar({ children }) {
//   const [expanded, setExpanded] = useState(true);

//   return (
//     <aside className={`h-screen fixed top-0 left-0 z-40 transition-all ${expanded ? "w-64" : "w-20"}`}>
//       <nav className="h-full flex flex-col bg-slate-800 border-r border-slate-700 shadow-sm">
//         <div className="p-4 pb-2 flex justify-between items-center">
//           <h1 className={`font-bold text-xl text-sky-400 overflow-hidden transition-all ${expanded ? "w-32" : "w-0"}`}>Admin</h1>
//           <button
//             onClick={() => setExpanded(curr => !curr)}
//             className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white"
//           >
//             {expanded ? <ChevronFirst size={20} /> : <ChevronLast size={20} />}
//           </button>
//         </div>

//         <SidebarContext.Provider value={{ expanded }}>
//           <ul className="flex-1 px-3">{children}</ul>
//         </SidebarContext.Provider>

//         <div className="border-t border-slate-700 flex p-3">
//           <img
//             src="https://ui-avatars.com/api/?background=38bdf8&color=0f172a&bold=true&name=Admin+User"
//             alt="User Avatar"
//             className="w-10 h-10 rounded-md"
//           />
//           <div className={`flex justify-between items-center overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}`}>
//             <div className="leading-4">
//               <h4 className="font-semibold text-gray-200">Admin User</h4>
//               <span className="text-xs text-gray-400">admin@example.com</span>
//             </div>
//             <MoreVertical size={20} className="text-gray-400" />
//           </div>
//         </div>
//       </nav>
//     </aside>
//   );
// }

// function SidebarItem({ icon, text, active, alert }) {
//   const { expanded } = useContext(SidebarContext);

//   return (
//     <li
//       className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors group ${
//         active
//           ? "bg-gradient-to-tr from-sky-500 to-sky-400 text-white"
//           : "hover:bg-slate-700 text-gray-400 hover:text-gray-200"
//       }`}
//     >
//       {icon}
//       <span className={`overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}`}>{text}</span>
//       {alert && <div className={`absolute right-2 w-2 h-2 rounded bg-sky-400 ${expanded ? "" : "top-2"}`} />}
//       {!expanded && (
//         <div className="absolute left-full rounded-md px-2 py-1 ml-6 bg-slate-700 text-gray-200 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
//           {text}
//         </div>
//       )}
//     </li>
//   );
// }


// export default function App() {
//   return (
//     <div className="flex bg-slate-900 min-h-screen">
//       <SideBar>
//         <SidebarItem icon={<Home size={20} />} text="Dashboard" active />
//         <SidebarItem icon={<Users size={20} />} text="Users" />
//         <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert />
//         <SidebarItem icon={<Mail size={20} />} text="Contact Pages" />
//         <hr className="my-3 border-slate-700" />
//         <SidebarItem icon={<LogOut size={20} />} text="Log out" />
//       </SideBar>

//       <div className="flex-1 transition-all ml-20 lg:ml-64">
//         <Header />
//         <main className="p-6">
//           <h1 className="text-3xl font-bold text-gray-100">Dashboard</h1>
//           <p className="mt-2 text-gray-400">Welcome to the Admin Panel!</p>

//           <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             <div className="bg-slate-800 p-6 rounded-lg shadow-md">
//               <h3 className="text-lg font-semibold text-gray-300">Total Users</h3>
//               <p className="text-3xl font-bold text-white mt-2">1,204</p>
//             </div>
//             <div className="bg-slate-800 p-6 rounded-lg shadow-md">
//               <h3 className="text-lg font-semibold text-gray-300">Total Recipes</h3>
//               <p className="text-3xl font-bold text-white mt-2">342</p>
//             </div>
//             <div className="bg-slate-800 p-6 rounded-lg shadow-md">
//               <h3 className="text-lg font-semibold text-gray-300">Contact Messages</h3>
//               <p className="text-3xl font-bold text-white mt-2">82</p>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }
