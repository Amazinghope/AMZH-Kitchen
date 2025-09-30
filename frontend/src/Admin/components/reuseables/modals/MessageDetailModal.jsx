import React from 'react';

const MessageDetailModal = ({ message, onClose }) => {
  if (!message) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
      <div className="bg-slate-800 rounded-lg p-6 w-full max-w-2xl mx-4 shadow-xl border border-slate-700">
        <div className="flex justify-between items-center border-b border-slate-700 pb-4 mb-4">
          <h2 className="text-2xl font-bold text-white">Message from {message.name}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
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
          <div>
            <div className="text-sm font-semibold text-gray-400">Email</div>
            <div className="text-lg text-sky-400">{message.email}</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-400">Message</div>
            <p className="mt-1 text-gray-300 whitespace-pre-wrap">{message.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageDetailModal;