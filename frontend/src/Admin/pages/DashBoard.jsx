import { createContext} from 'react';
import { SideBar } from '../components/reuseables/SideBar';
import { SidebarItem } from '../components/SideBarItem';
import {Home,Users,NotebookText,Mail, LogOut,} from 'lucide-react';
import Header from '../components/reuseables/Header';
import { Link } from 'react-router-dom';


const SidebarContext = createContext();


export default function DashBoard() {
  return (
    <div className="flex bg-slate-900 min-h-screen">
      <SideBar>
     <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" active /></Link>
       <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link> 
        <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
        <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" /> </Link>
        <hr className="my-3 border-slate-700" />
       <Link to={'/admin-logout'}>  <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
      </SideBar>

      <div className="flex-1 transition-all ml-20 lg:ml-64">
        <Header/>
        <main className="p-6">
          <h1 className="text-3xl font-bold text-gray-100">Dashboard</h1>
          {/* <p className="mt-2 text-gray-400">Welcome to the Admin Panel!</p> */}

         <h1 className="text-3xl font-bold mb-4 text-white">Welcome to the Admin Dashboard</h1>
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


          {/* <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-300">Total Users</h3>
              <p className="text-3xl font-bold text-white mt-2">1,204</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-300">Total Recipes</h3>
              <p className="text-3xl font-bold text-white mt-2">342</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-300">Contact Messages</h3>
              <p className="text-3xl font-bold text-white mt-2">82</p>
            </div>
          </div> */}
        </main>
      </div>
    </div>
  );
}





// import { useState } from "react";
// import Sidebar from "../components/reuseables/SideBar";
// import Header from "../components/reuseables/Header";

// const Dashboard = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

//   return (
//     <div className="flex">
//       <Sidebar isOpen={isSidebarOpen} />

//       <div
//         className={`flex-1 transition-all duration-300 ${
//           isSidebarOpen ? "ml-64" : "ml-20"
//         }`}
//       >
//         <Header toggleSidebar={toggleSidebar} />

//         <div className="mt-16 p-6">
//           <h2 className="text-2xl font-semibold text-gray-700">Welcome!</h2>
//           <p className="text-gray-500 mt-2">This is your admin dashboard.</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;




// // import SideBar from "../components/reuseables/SideBar"
// // import Header from "../components/reuseables/Header"
// // // import DashboardLayout from "./Allpages"
// // import App from "./Allpages"

// // const DashBoard = () => {
// //   return (
    
// //     <div>
// //       {/* <SideBar/> */}
// //       {/* <Header/> */}

// //       <App/>
// //       {/* <DashboardLayout/> */}

      
// //     </div>
// //   )
// // }

// // export default DashBoard
