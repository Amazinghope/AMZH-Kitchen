import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
// import { getUserProfile, updateUserProfile } from "../features/user/userSlice";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const EditUserAdmin = () => {
  const [editFormData, setEditFormData] = useState({
    name: "",
    username: "",
    password: "",
    role: "",
  });

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const { id } = useParams();
  const { token } = useSelector((state) => state.auth);

  // function to handle update user
  const handleUpdateUser = async () => {
    try {
      await axios.patch(
        `${BASE_URL}/api/user/update-profile/${id}`,
        editFormData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Edit Profile</h1>
      <form onSubmit={handleUpdateUser}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded"
            name="name"
            value={editFormData.name}
            onChange={handleEditFormChange}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1" htmlFor="username">
            UserName
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded"
            name="username"
            value={editFormData.usename}
            onChange={handleEditFormChange}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            className="w-full border border-gray-300 px-3 py-2 rounded"
            name="password"
            value={editFormData.password}
            onChange={handleEditFormChange}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1" htmlFor="role">
            Role
          </label>
          <select
            name="role"
            className="w-full border border-gray-300 px-3 py-2 rounded"
            value={editFormData.role}
            onChange={handleEditFormChange}
            required
          >
            <option value="" disabled selected>Select role</option>
            <option value="admin">Admin</option>
            <option value="regular">Regular</option>
          </select>
        </div>
       
       <div className="flex justify-center space-x-3">
        <button onClick={() => history.go(-1)}
          className="py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Go back
        </button>
        <button
          onClick={handleUpdateUser}
          type="submit"
          className=" bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
          // disabled={isLoading}
        >
          Update
          {/* {isLoading ? "Updating..." : "Update Profile"} */}
        </button>

       </div>
              </form>
    </div>
  );
};

export default EditUserAdmin;

// import { useState, useEffect } from "react";

// const EditUserForm = ({ user = {}, onSave, onCancel }) => {
//   const [formData, setFormData] = useState(user);

//   useEffect(() => {
//     setFormData(user || {});
//   }, [user]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const dataToSave = { ...formData };

//     // Simulate avatar for new users
//     if (!dataToSave.id && dataToSave.name) {
//       dataToSave.avatar = `https://ui-avatars.com/api/?name=${dataToSave.name.replace(' ', '+')}&background=random`;
//     }

//     onSave(dataToSave);
//   };

//   // If formData is undefined, don't render the form yet
//   if (!formData) return null;

//   return (
//     <div className="bg-slate-700 shadow-md rounded-lg p-6 mb-6">
//       <h2 className="text-xl font-bold text-white mb-4">
//         {formData?.id ? "Update User" : "Add New User"}
//       </h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-gray-300 mb-1">Name</label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name || ""}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//             required
//           />
//         </div>
//         <div>
//           <label className="block text-gray-300 mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email || ""}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//             required
//           />
//         </div>
//         <div>
//           <label className="block text-gray-300 mb-1">Role</label>
//           <select
//             name="role"
//             value={formData.role || ""}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//           >
//             <option value="">Select Role</option>
//             <option value="Admin">Admin</option>
//             <option value="Editor">Editor</option>
//             <option value="Viewer">Viewer</option>
//           </select>
//         </div>
//         <div>
//           <label className="block text-gray-300 mb-1">Status</label>
//           <select
//             name="status"
//             value={formData.status || ""}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//           >
//             <option value="">Select Status</option>
//             <option value="Active">Active</option>
//             <option value="Inactive">Inactive</option>
//           </select>
//         </div>
//         <div className="flex gap-4 pt-2">
//           <button
//             type="submit"
//             className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
//           >
//             {formData.id ? "Update User" : "Add User"}
//           </button>
//           <button
//             type="button"
//             onClick={onCancel}
//             className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default EditUserForm;

// import { useState, useEffect } from "react";

// const EditUserform
//  = ({ user, onSave, onCancel }) => {
//   const [formData, setFormData] = useState(user);

//   // Update form data if the user prop changes (e.g., when clicking "edit")
//   useEffect(() => {
//     setFormData(user);
//   }, [user]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Simulate a new avatar for new users
//     if (!formData.id) {
//       formData.avatar = `https://ui-avatars.com/api/?name=${formData.name.replace(' ', '+')}&background=random`;
//     }
//     onSave(formData);
//   };

//   return (
//     <div className="bg-slate-700 shadow-md rounded-lg p-6 mb-6">
//       <h2 className="text-xl font-bold text-white mb-4">
//         {formData.id ? "Update User" : "Add New User"}
//       </h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-gray-300 mb-1">Name</label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//             required
//           />
//         </div>
//         <div>
//           <label className="block text-gray-300 mb-1">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//             required
//           />
//         </div>
//         <div>
//           <label className="block text-gray-300 mb-1">Role</label>
//           <select
//             name="role"
//             value={formData.role}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//           >
//             <option value="Admin">Admin</option>
//             <option value="Editor">Editor</option>
//             <option value="Viewer">Viewer</option>
//           </select>
//         </div>
//         <div>
//           <label className="block text-gray-300 mb-1">Status</label>
//           <select
//             name="status"
//             value={formData.status}
//             onChange={handleChange}
//             className="w-full p-2 rounded-md bg-slate-800 text-white border border-slate-600 focus:outline-none focus:border-sky-500"
//           >
//             <option value="Active">Active</option>
//             <option value="Inactive">Inactive</option>
//           </select>
//         </div>
//         <div className="flex gap-4 pt-2">
//           <button
//             type="submit"
//             className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
//           >
//             {formData.id ? "Update User" : "Add User"}
//           </button>
//           <button
//             type="button"
//             onClick={onCancel}
//             className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default EditUserform
// ;
