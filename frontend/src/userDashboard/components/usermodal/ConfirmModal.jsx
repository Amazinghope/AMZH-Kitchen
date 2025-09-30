import React from 'react';

const ConfirmModal = ({ isOpen, message, onConfirm, onCancel }) => {
  // If the modal is not open, don't render anything
  if (!isOpen) return null;

  return (
    // Overlay for the modal, covers the entire screen
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      {/* Modal content box */}
      <div className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-sm w-full">
        {/* Modal Title */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Confirm Action</h2>
        {/* Modal Message */}
        <p className="text-gray-700 mb-6">{message}</p>
        {/* Action Buttons */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel} // Calls the cancel function passed from parent
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm} // Calls the confirm function passed from parent
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
