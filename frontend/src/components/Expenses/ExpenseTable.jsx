import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';

const ExpenseTable = ({ expenses, onEdit, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-neutral-600 dark:text-neutral-400 text-lg">No expenses found</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className="text-right">Amount</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense, index) => (
              <tr key={expense._id} className={index % 2 === 0 ? 'bg-white dark:bg-neutral-800' : 'bg-neutral-50 dark:bg-neutral-700/50'}>
                <td>
                  <span className="font-medium text-neutral-900 dark:text-white">
                    {new Date(expense.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </td>
                <td>
                  <span className="text-neutral-700 dark:text-neutral-300">
                    {expense.description}
                  </span>
                </td>
                <td>
                  <span className="badge-info">
                    {expense.category.name}
                  </span>
                </td>
                <td className="text-right">
                  <span className="font-bold text-neutral-900 dark:text-white text-lg">
                    ${parseFloat(expense.amount).toFixed(2)}
                  </span>
                </td>
                <td>
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(expense)}
                      className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200 text-blue-600 dark:text-blue-400 hover:shadow-sm"
                      title="Edit expense"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(expense._id)}
                      className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 text-red-600 dark:text-red-400 hover:shadow-sm"
                      title="Delete expense"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseTable;
