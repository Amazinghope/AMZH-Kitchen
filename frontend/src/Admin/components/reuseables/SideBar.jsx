import { useState, createContext, useContext } from "react";
import { ChevronFirst, ChevronLast, MoreVertical } from "lucide-react";
import { SidebarContext } from "../../Context";



// --- Sidebar Component ---
export function SideBar({ children }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <aside className={`h-screen fixed top-0 left-0 z-40 transition-all ${expanded ? "w-64" : "w-20"}`}>
      <nav className="h-full flex flex-col bg-slate-800 border-r border-slate-700 shadow-sm">
        <div className="p-4 pb-2 flex justify-between items-center">
          <h1 className={`font-bold text-xl text-sky-400 overflow-hidden transition-all ${expanded ? "w-32" : "w-0"}`}>Admin</h1>
          <button
            onClick={() => setExpanded((curr) => !curr)}
            className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white"
          >
            {expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
        </div>

        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-3">{children}</ul>
        </SidebarContext.Provider>

        <div className="border-t border-slate-700 flex p-3">
          <img
            src="https://ui-avatars.com/api/?background=38bdf8&color=0f172a&bold=true&name=Admin+User"
            alt="User Avatar"
            className="w-10 h-10 rounded-md"
          />
          <div
            className={`flex justify-between items-center overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}`}
          >
            <div className="leading-4">
              <h4 className="font-semibold text-gray-200">Admin User</h4>
              <span className="text-xs text-gray-400">admin@example.com</span>
            </div>
            <MoreVertical size={20} className="text-gray-400" />
          </div>
        </div>
      </nav>
    </aside>
  );
}



// import { useState, createContext, useContext } from "react";
// import { ChevronFirst, ChevronLast, MoreVertical } from "lucide-react";
// import { SidebarContext } from "../../Context";

// export function SideBar({ children }) {
//   const [expanded, setExpanded] = useState(true);

//   return (
//     <aside
//       className={`h-screen fixed top-0 left-0 z-40 transition-all ${
//         expanded ? "w-64" : "w-20"
//       }`}
//     >
//       <nav className="h-full flex flex-col bg-slate-800 border-r border-slate-700 shadow-sm">
//         <div className="p-4 pb-2 flex justify-between items-center">
//           <h1
//             className={`font-bold text-xl text-sky-400 overflow-hidden transition-all ${
//               expanded ? "w-32" : "w-0"
//             }`}
//           >
//             Admin
//           </h1>
//           <button
//             onClick={() => setExpanded((curr) => !curr)}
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
//           <div
//             className={`flex justify-between items-center overflow-hidden transition-all ${
//               expanded ? "w-52 ml-3" : "w-0"
//             }`}
//           >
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
