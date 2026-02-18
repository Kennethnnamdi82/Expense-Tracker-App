import React from 'react';
import { CheckCircle, X } from 'lucide-react';

const SuccessAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-700 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <CheckCircle size={18} />
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default SuccessAlert;
