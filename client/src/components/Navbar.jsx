import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-blue-200 transition">
          📝 Blog Platform
        </Link>
        
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/create" className="hover:text-blue-200 transition font-semibold">
                ✍️ Write Post
              </Link>
              <span className="text-sm text-blue-100">Welcome, {user.username}!</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition">
                Login
              </Link>
              <Link to="/register" className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
