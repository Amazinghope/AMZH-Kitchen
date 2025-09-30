import  { useState } from 'react';
import { User, Lock} from 'lucide-react';
import SideNav from '../../components/SideNav';

const UsersProfile = () => {
  const [userName, setUserName] = useState('John Doe');
  const [userEmail, setUserEmail] = useState('john.doe@example.com');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
    // In a real app, send data to backend
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('New password and confirm password do not match!');
      return;
    }
    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    alert('Password changed successfully!');
    setNewPassword('');
    setConfirmPassword('');
    // In a real app, send new password to backend
  };

  return (
    <div>
      <SideNav/>
      <div className="p-8 ml-72">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
        <User className="mr-3 text-blue-600" size={36} /> My Profile
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <User className="mr-2 text-blue-500" size={24} /> Personal Information
          </h2>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                id="name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                id="email"
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                value={userEmail}
                readOnly
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed from here.</p>
            </div>
            <button
              type="submit"
              className="w-full px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center">
            <Lock className="mr-2 text-red-500" size={24} /> Change Password
          </h2>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input
                type="password"
                id="new-password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                id="confirm-password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full px-5 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-md"
            >
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>

    </div>
  );
};

export default UsersProfile;


// // src/userDashboard/pages/Profile.jsx
// import { useState } from 'react';

// const UserProfile = () => {
//   const [avatar, setAvatar] = useState(null);

//   const handleAvatarChange = (e) => {
//     const file = e.target.files[0];
//     if (file) setAvatar(URL.createObjectURL(file));
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">My Profile</h1>
//       <div className="space-y-4">
//         <div>
//           <label className="block font-medium">Upload Avatar:</label>
//           <input type="file" onChange={handleAvatarChange} />
//         </div>
//         {avatar && <img src={avatar} alt="Avatar" className="w-32 h-32 rounded-full border" />}
//       </div>
//     </div>
//   );
// };

// export default UserProfile;
