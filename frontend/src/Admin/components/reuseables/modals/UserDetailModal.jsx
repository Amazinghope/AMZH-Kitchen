// components/UserDetailModal.jsx
import React from 'react';

const UserDetailModal = ({ user, onClose }) => {
  if (!user) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-slate-800 rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center border-b border-slate-700 pb-4 mb-4">
          <h2 className="text-2xl font-bold text-white">User Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex justify-center">
            <img
              className="w-24 h-24 rounded-full border-4 border-sky-500"
              src={user.avatar}
              alt={`${user.name} avatar`}
            />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-400">Name</div>
            <div className="text-lg text-white">{user.name}</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-400">Email</div>
            <div className="text-lg text-white">{user.email}</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-400">Role</div>
            <div className="text-lg text-white">{user.role}</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-400">Status</div>
            <div className={`text-lg font-bold ${user.status === 'Active' ? 'text-green-500' : 'text-red-500'}`}>
              {user.status}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailModal;