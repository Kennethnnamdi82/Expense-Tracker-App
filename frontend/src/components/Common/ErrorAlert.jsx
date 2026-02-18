import React from 'react';
import { X } from 'lucide-react';

const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg flex justify-between items-center">
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-red-700 dark:text-red-300 hover:text-red-900 dark:hover:text-red-100"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
