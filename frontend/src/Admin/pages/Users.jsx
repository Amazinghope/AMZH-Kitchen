import { SideBar } from "../components/reuseables/SideBar";
import { SidebarItem } from "../components/SideBarItem";
import { Link } from "react-router-dom";
// import { SideBar } from "../components/reusables/SideBar";
import { Plus, Edit, Trash2, Search, Eye, Home, Users, Mail, LogOut, NotebookText } from "lucide-react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
// import AddUser from "./AddUser";

function User() {
   // Get token from Redux state and initialize the navigation hook
  const { token } = useSelector((state) => state.auth);
  const [users, setUsers] = useState([]);
   const [loading, setLoading] = useState(true);

   //function to implement logout
   const dispatch = useDispatch()
   // State for confirmation modal
   const [displayDeleteModal, setDisplayDeleteModal] = useState(false)
   const [userToDelete, setUserToDelete] = useState(null)
   const [message, setMessage] = useState('')
   
   const [filteredUsers, setFilteredUsers] = useState([])
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user/all-users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setUsers(res.data.usersDetails || []);
      setFilteredUsers(res.data.usersDetails || []);
      setError("");
    } catch (e) {
      setError(e.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [token]);

  // the use effect hook fetchs users when component mounts or state change
  useEffect(() => {
    if(token){
      fetchUsers();
    }else{
      setLoading(false)
    }  
  }, [fetchUsers, token]);

  //Function to navigate to the user details page
  const viewDetails = (id) => {
    navigate(`/user-details/${id}`);
  };

  // Function to handle update of user details
  const handleUpdate = (id) => {
    navigate(`/update-profile/${id}`)
  }

  //Function to handle adduser
  const handleAddNewUser = () =>{
    navigate(`/register-user`)
  }

  // function to handle delete 

  const handleDelete = (id) => {
    setUserToDelete(id)
    setDisplayDeleteModal(true)
    const user =users.find((u)=> u._id === id)
    setMessage(`Are you sure you want to delete,  ${user?.name || 'this user'} as your actions cannot be undone?`)
  };

  // handler to perform deletion from backend
  const handleConfirmDelete = async() => {
  try {
    await axios.delete(`http://localhost:5000/api/user/delete-user/${userToDelete}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // After Successful deletion re-fetch the user list to update the UI
    fetchUsers()

  } catch (error) {
    console.log(error.message)
  } finally{
    setDisplayDeleteModal(false)
    setUserToDelete(null)
  }
  }

  // Handler to cancel the deletion
  const handleCancelDelete = () =>{
    setDisplayDeleteModal(false)
    setUserToDelete(null)
  }
  
  useEffect(() => {
    if (!searchTerm) {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(
        users.filter((user) =>
          [user.name, user.email, user.role]
            .join(" ")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, users]);

  return (
    <div className="flex">
           {/* Sidebar */}
       <SideBar>
         <Link to={"/dashboard"}>
           {" "}
           <SidebarItem icon={<Home size={20} />} text="Dashboard" />
         </Link>
         <Link to={"/users"}>
          {" "}
           <SidebarItem icon={<Users size={20} />} text="Users" active />{" "}
         </Link>
         <Link to={"/recipes"}>
           {" "}
           <SidebarItem
            icon={<NotebookText size={20} />}
            text="Recipes"
            alert
          />{" "}
        </Link>
        <Link to={"/contact"}>
          {" "}
          <SidebarItem icon={<Mail size={20} />} text="Contact" />{" "}
        </Link>
        <hr className="my-3 border-slate-700" />

        
          
          <button onClick={()=> dispatch(logout())}>
          <SidebarItem icon={<LogOut size={20} />} text="Log out" />
          </button>
        
      </SideBar>

  
      <div className="flex-1 p-8 bg-gray-50 overflow-auto ml-64">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Manage Users</h2>

        {/* Top Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          <div className="relative flex items-center w-full md:w-1/3 max-w-sm">
            <Search className="absolute left-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button onClick={()=> handleAddNewUser()} className="flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
            <Plus className="mr-2" size={20} /> Add New User
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-10 text-gray-500">
            Loading users...
          </div>
        )}

        {/* Error State */}
        {error && <div className="text-center py-10 text-red-500">{error}</div>}

        {/* No Users Found */}
        {!loading && !error && filteredUsers.length === 0 && (
          <div className="text-center py-10 text-gray-500">No users found.</div>
        )}

        {/* Users Table */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      S/N
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredUsers.map((user, index) => (
                    <tr
                      key={user._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="pl-6 whitespace-nowrap text-sm font-medium text-gray-900">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {user.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === "admin"
                            ? "bg-green-400 capitalize text-gray-900"
                            : user.role === "regular"
                              ? "bg-yellow-100 capitalize text-yellow-800"
                              : "bg-green-100 text-green-800"
                            }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          className="text-green-600 hover:text-green-800 mr-4"
                          title="View"
                          onClick={() => viewDetails(user._id)}
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleUpdate(user._id)}
                          className="text-blue-600 hover:text-blue-900 mr-4"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                         onClick={() => handleDelete(user._id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {/* Delete confirmation modal */}
     {displayDeleteModal && ( <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      {/* Modal content box */}
      <div className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-sm w-full">
        {/* Modal Title */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Confirm Action</h2>
        {/* Modal Message */}
        <p className="text-gray-700 mb-6">{message}</p>
        {/* Action Buttons */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={handleCancelDelete} // Calls the cancel function passed from parent
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmDelete} // Calls the confirm function passed from parent
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>)}
    </div>
  );
}

export default User;



// import { useState } from "react";
// import Header from "../components/reuseables/Header";
// import { SideBar } from "../components/reuseables/SideBar";
// import { SidebarItem } from "../components/SideBarItem";
// import { Link } from "react-router-dom";
// import UserDetailModal from "../components/reuseables/modals/UserDetailModal";
// import UserForm from "../components/UserForm"; // Import the new UserForm component

// import { Home, Users,NotebookText,Mail,LogOut,MoreVertical,FilePenLine,Trash2,Eye,Plus,} from "lucide-react";



// function User() {
//   const [users, setUsers] = useState();
//   const [openActionMenu, setOpenActionMenu] = useState(null);
//   const [editingUser, setEditingUser] = useState(null); // State for the user being edited

//   const [viewingUser, setViewingUser] = useState(null);
//   const addUser = (newUser) => {
//     // In a real application, the ID would come from the database
//     const newId =
//       users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
//     setUsers([...users, { ...newUser, id: newId }]);
//     setEditingUser(null); // Close the form
//   };

//   const updateUser = (updatedUser) => {
//     setUsers(
//       users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
//     );
//     setEditingUser(null); // Close the form after updating
//   };

//   const deleteUser = (userId) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       setUsers(users.filter((user) => user.id !== userId));
//     }
//   };

//   const handleEditClick = (user) => {
//     setEditingUser(user);
//     setOpenActionMenu(null); // Close the action menu
//   };

//   const handleAddClick = () => {
//     setEditingUser({ name: "", email: "", role: "", status: "Active" });
//   };

//   const handleCancel = () => {
//     setEditingUser(null);
//   };

//   return (
//     <div className="bg-slate-700 min-h-screen flex">
//       {/* Sidebar */}
//       <SideBar>
//         <Link to={"/dashboard"}>
//           {" "}
//           <SidebarItem icon={<Home size={20} />} text="Dashboard" />
//         </Link>
//         <Link to={"/users"}>
//           {" "}
//           <SidebarItem icon={<Users size={20} />} text="Users" active />{" "}
//         </Link>
//         <Link to={"/recipes"}>
//           {" "}
//           <SidebarItem
//             icon={<NotebookText size={20} />}
//             text="Recipes"
//             alert
//           />{" "}
//         </Link>
//         <Link to={"/contact"}>
//           {" "}
//           <SidebarItem icon={<Mail size={20} />} text="Contact" />{" "}
//         </Link>
//         <hr className="my-3 border-slate-700" />
//         <Link to={"/admin-logout"}>
//           {" "}
//           <SidebarItem icon={<LogOut size={20} />} text="Log out" />
//         </Link>
//       </SideBar>

//       {/* Main Content */}
//       <main className="flex-1 transition-all ml-20 lg:ml-64 p-5">
//         <Header />
//         <div className="flex justify-between items-center mt-3 mb-6">
//           <h1 className="text-3xl font-bold text-white">Users</h1>
//           <button
//             onClick={handleAddClick}
//             className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
//           >
//             <Plus size={18} /> Add User
//           </button>
//         </div>

//         {/* User Form (conditionally rendered) */}
//         {editingUser && (
//           <UserForm
//             user={editingUser}
//             onSave={editingUser.id ? updateUser : addUser}
//             onCancel={handleCancel}
//           />
//         )}

//         <div className="bg-slate-800 shadow-md rounded-lg overflow-hidden mt-6">
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left text-gray-400">
//               <thead className="text-xs text-gray-300 uppercase bg-slate-700">
//                 <tr>
//                   <th scope="col" className="px-6 py-3">
//                     Name
//                   </th>
//                   <th scope="col" className="px-6 py-3">
//                     Role
//                   </th>
//                   <th scope="col" className="px-6 py-3">
//                     Status
//                   </th>
//                   <th scope="col" className="px-6 py-3 text-right">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.map((user, index) => (
//                   <tr
//                     key={user.id}
//                     className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700"
//                   >
//                     <th
//                       scope="row"
//                       className="flex items-center px-6 py-4 text-white whitespace-nowrap"
//                     >
//                       <img
//                         className="w-10 h-10 rounded-full"
//                         src={user.avatar}
//                         alt={`${user.name} avatar`}
//                       />
//                       <div className="pl-3">
//                         <div className="text-base font-semibold">
//                           {user.name}
//                         </div>
//                         <div className="font-normal text-gray-400">
//                           {user.email}
//                         </div>
//                       </div>
//                     </th>
//                     <td className="px-6 py-4">{user.role}</td>
//                     <td className="px-6 py-4">
//                       <div className="flex items-center">
//                         <div
//                           className={`h-2.5 w-2.5 rounded-full mr-2 ${
//                             user.status === "Active"
//                               ? "bg-green-500"
//                               : "bg-red-500"
//                           }`}
//                         ></div>
//                         {user.status}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <div className="relative">
//                         <button
//                           onClick={() =>
//                             setOpenActionMenu(
//                               openActionMenu === user.id ? null : user.id
//                             )
//                           }
//                           className="p-1.5 rounded-lg hover:bg-slate-700 text-gray-400 hover:text-white"
//                         >
//                           <MoreVertical size={20} />
//                         </button>
//                         {openActionMenu === user.id && (
//                           <div className="absolute top-full right-0 mt-2 w-32 bg-slate-700 rounded-md shadow-lg z-10 border border-slate-600">
//                             <ul className="py-1">
//                               <li>
//                                 <button
//                                   onClick={() => {
//                                     setViewingUser(user);
//                                     setOpenActionMenu(null); // Close the action menu
//                                   }}
//                                   className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-slate-600"
//                                 >
//                                   <Eye size={16} /> View
//                                 </button>{" "}
//                               </li>
//                               <li>
//                                 <button
//                                   onClick={() => handleEditClick(user)}
//                                   className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-slate-600"
//                                 >
//                                   <FilePenLine size={16} /> Update
//                                 </button>
//                               </li>
//                               <li>
//                                 <button
//                                   onClick={() => deleteUser(user.id)}
//                                   className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-slate-600 hover:text-red-400"
//                                 >
//                                   <Trash2 size={16} /> Delete
//                                 </button>
//                               </li>
//                             </ul>
//                           </div>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </main>

//       {viewingUser && (
//         <UserDetailModal
//           user={viewingUser}
//           onClose={() => setViewingUser(null)}
//         />
//       )}
//     </div>
//   );
// }

// export default User;

// import Header from "../components/reuseables/Header";
// import { useState } from "react";
// import { SideBar } from "../components/reuseables/SideBar";
// import { SidebarItem } from "../components/SideBarItem";
// import { Link } from "react-router-dom";
// import {  Home, Users, NotebookText, Mail, LogOut, MoreVertical,  FilePenLine, Trash2, Eye} from 'lucide-react';

//  function User() {
//   const [openActionMenu, setOpenActionMenu] = useState(null);

//   const usersData = [
//     {
//       name: "John Doe",
//       email: "john.doe@example.com",
//       role: "Admin",
//       status: "Active",
//       avatar: "https://ui-avatars.com/api/?name=John+Doe&background=random",
//     },
//     {
//       name: "Jane Smith",
//       email: "jane.smith@example.com",
//       role: "Editor",
//       status: "Active",
//       avatar: "https://ui-avatars.com/api/?name=Jane+Smith&background=random",
//     },
//     {
//       name: "Sam Wilson",
//       email: "sam.wilson@example.com",
//       role: "Viewer",
//       status: "Inactive",
//       avatar: "https://ui-avatars.com/api/?name=Sam+Wilson&background=random",
//     },
//     {
//       name: "Alice Johnson",
//       email: "alice.johnson@example.com",
//       role: "Editor",
//       status: "Active",
//       avatar:
//         "https://ui-avatars.com/api/?name=Alice+Johnson&background=random",
//     },
//     {
//       name: "Bob Brown",
//       email: "bob.brown@example.com",
//       role: "Viewer",
//       status: "Active",
//       avatar: "https://ui-avatars.com/api/?name=Bob+Brown&background=random",
//     },
//   ];

//   return (
//     <div className="bg-slate-700">
//              <SideBar>
//      <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" active /></Link>
//       <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link>
//        <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
//         <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" /> </Link>
//          <hr className="my-3 border-slate-700" />
//         <Link to={'/admin-logout'}>  <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
//        </SideBar>

//     <main className="flex-1 transition-all ml-20 lg:ml-64 ">
//       <Header/>
//       <div className="flex justify-between items-center mt-3 mb-6 px-5 ">
//         <h1 className="text-3xl font-bold text-white">Users</h1>
//         <button className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
//           Add User
//         </button>
//       </div>

//       <div className="bg-slate-800 shadow-md rounded-lg overflow-hidden h-screen">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left text-gray-400">
//             <thead className="text-xs text-gray-300 uppercase bg-slate-700">
//               <tr>
//                 <th scope="col" className="px-6 py-3">
//                   Name
//                 </th>
//                 <th scope="col" className="px-6 py-3">
//                   Role
//                 </th>
//                 <th scope="col" className="px-6 py-3">
//                   Status
//                 </th>
//                 <th scope="col" className="px-6 py-3 text-right">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {usersData.map((user, index) => (
//                 <tr
//                   key={index}
//                   className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700"
//                 >
//                   <th
//                     scope="row"
//                     className="flex items-center px-6 py-4 text-white whitespace-nowrap"
//                   >
//                     <img
//                       className="w-10 h-10 rounded-full"
//                       src={user.avatar}
//                       alt={`${user.name} avatar`}
//                     />
//                     <div className="pl-3">
//                       <div className="text-base font-semibold">{user.name}</div>
//                       <div className="font-normal text-gray-400">
//                         {user.email}
//                       </div>
//                     </div>
//                   </th>
//                   <td className="px-6 py-4">{user.role}</td>
//                   <td className="px-6 py-4">
//                     <div className="flex items-center">
//                       <div
//                         className={`h-2.5 w-2.5 rounded-full mr-2 ${
//                           user.status === "Active"
//                             ? "bg-green-500"
//                             : "bg-red-500"
//                         }`}
//                       ></div>
//                       {user.status}
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 text-right">
//                     <div className="relative">
//                       <button
//                         onClick={() =>
//                           setOpenActionMenu(
//                             openActionMenu === index ? null : index
//                           )
//                         }
//                         className="p-1.5 rounded-lg hover:bg-slate-700 text-gray-400 hover:text-white"
//                       >
//                         <MoreVertical size={20} />
//                       </button>
//                       {openActionMenu === index && (
//                         <div className="absolute top-full right-0 mt-2 w-32 bg-slate-700 rounded-md shadow-lg z-10 border border-slate-600">
//                           <ul className="py-1">
//                             <li>
//                               <a
//                                 href="#"
//                                 className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-slate-600"
//                               >
//                                 <Eye size={16} /> View
//                               </a>
//                             </li>
//                             <li>
//                               <a
//                                 href="#"
//                                 className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-slate-600"
//                               >
//                                 <FilePenLine size={16} /> Update
//                               </a>
//                             </li>
//                             <li>
//                               <a
//                                 href="#"
//                                 className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-slate-600 hover:text-red-400"
//                               >
//                                 <Trash2 size={16} /> Delete
//                               </a>
//                             </li>
//                           </ul>
//                         </div>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </main>
//     </div>
//   );
// }
// export default User

// import Header from "../components/reuseables/Header";
// import { SideBar } from "../components/reuseables/SideBar";
// import { SidebarItem } from "../components/SideBarItem";
// import { Link } from "react-router-dom";
// import {Home,Users,NotebookText,Mail, LogOut,} from 'lucide-react';

// const User = () => {
//   const userList = [
//     { name: "Jane Doe", email: "jane@example.com", role: "Editor" },
//     { name: "John Smith", email: "john@example.com", role: "Admin" },
//   ];

//   return (
//     <div>

//         <SideBar>
//      <Link to={'/dashboard'}> <SidebarItem icon={<Home size={20} />} text="Dashboard" active /></Link>
//        <Link to={'/users'}> <SidebarItem icon={<Users size={20} />} text="Users" /> </Link>
//         <Link to={'/recipes'}> <SidebarItem icon={<NotebookText size={20} />} text="Recipes" alert /> </Link>
//         <Link to={'/contact'}> <SidebarItem icon={<Mail size={20} />} text="Contact" /> </Link>
//         <hr className="my-3 border-slate-700" />
//        <Link to={'/admin-logout'}>  <SidebarItem icon={<LogOut size={20} />} text="Log out" /></Link>
//       </SideBar>

//     <div className="ml-64 p-6 bg-gray-100 min-h-screen " >
//         <Header/>
//       <h1 className="text-3xl font-bold text-blue-900 mb-4">User Management</h1>
//       <table className="min-w-full bg-white shadow rounded-xl overflow-hidden">
//         <thead className="bg-blue-800 text-white">
//           <tr>
//             <th className="text-left p-4">Name</th>
//             <th className="text-left p-4">Email</th>
//             <th className="text-left p-4">Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {userList.map((user, i) => (
//             <tr key={i} className="border-b hover:bg-blue-50">
//               <td className="p-4">{user.name}</td>
//               <td className="p-4">{user.email}</td>
//               <td className="p-4">{user.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//     </div>
//   );
// };

// export default User;
