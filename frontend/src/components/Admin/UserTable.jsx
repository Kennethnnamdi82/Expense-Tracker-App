import React from 'react';
import { Trash2, Lock, Unlock } from 'lucide-react';

const UserTable = ({ users, onChangeRole, onToggleStatus, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-neutral-600 dark:text-neutral-400 text-lg">No users found</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id} className={index % 2 === 0 ? 'bg-white dark:bg-neutral-800' : 'bg-neutral-50 dark:bg-neutral-700/50'}>
                <td className="font-semibold text-neutral-900 dark:text-white">
                  {user.name}
                </td>
                <td>
                  <span className="text-neutral-600 dark:text-neutral-300 font-mono text-sm">
                    {user.email}
                  </span>
                </td>
                <td>
                  <select
                    value={user.role}
                    onChange={(e) => onChangeRole(user._id, e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm border border-neutral-300 dark:border-neutral-600 font-medium focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${user.isActive
                      ? 'badge-success'
                      : 'badge-danger'
                      }`}
                  >
                    {user.isActive ? 'Active' : 'Suspended'}
                  </span>
                </td>
                <td>
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onToggleStatus(user._id)}
                      className={`p-2 rounded-lg transition-all duration-200 ${user.isActive
                        ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                        : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                        }`}
                      title={user.isActive ? 'Suspend user' : 'Activate user'}
                    >
                      {user.isActive ? <Lock size={18} /> : <Unlock size={18} />}
                    </button>
                    <button
                      onClick={() => onDelete(user._id)}
                      className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
                      title="Delete user"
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

export default UserTable;
