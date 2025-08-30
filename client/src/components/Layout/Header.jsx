import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  UserIcon, 
  Bars3Icon, 
  ChevronDownIcon,
  PlusIcon,
  BuildingOfficeIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/solid';

export default function Header() {
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // Decode JWT token
  const decodeToken = (token) => {
    try {
      // Check if token exists and is a string
      if (!token || typeof token !== 'string') {
        return null;
      }

      // Check if token has the correct JWT format (3 parts separated by dots)
      const parts = token.split('.');
      if (parts.length !== 3) {
        return null;
      }

      const base64Url = parts[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    } 
  };

  // Check if token is expired
  const isTokenExpired = (token) => {
    // Return true if token doesn't exist
    if (!token) return true;
    
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return true;
    return Date.now() >= decoded.exp * 1000;
  };

  // Load user data from token
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      
      // If no token exists, user is not logged in
      if (!token) {
        setUser(null);
        return;
      }

      // Check if token is expired
      if (isTokenExpired(token)) {
        // Token expired, remove it
        localStorage.removeItem('token');
        setUser(null);
        return;
      }

      // Decode and set user data
      const decoded = decodeToken(token);
      if (decoded) {
        setUser(decoded);
      } else {
        // Invalid token, remove it
        localStorage.removeItem('token');
        setUser(null);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      // On any error, clear the token and user state
      localStorage.removeItem('token');
      setUser(null);
    }
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsDropdownOpen(false);
    navigate('/');
  };

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen && !event.target.closest('.dropdown-container')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Render navigation for non-logged in users
  const renderGuestNav = () => (
    <nav className="flex items-center space-x-8 text-gray-700 font-medium">
      <Link to="/" className="hover:text-purple-600 transition">Jobs</Link>
      <Link to="/companyRegistration" className="hover:text-purple-600 transition">Companies</Link>
      <Link to="/employer/login" className="hover:text-purple-600 transition">For Employers</Link>
      <Link to="/login" className="hover:text-purple-600 transition">Login</Link>
      <Link
        to="/register"
        className="ml-2 px-5 py-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold hover:opacity-90 transition"
      >
        Sign Up
      </Link>
    </nav>
  );

  // Render navigation for regular users
  const renderUserNav = () => (
    <nav className="flex items-center space-x-6 text-gray-700 font-medium">
      <Link to="/" className="hover:text-purple-600 transition">Jobs</Link>
      <Link to="/my-applications" className="hover:text-purple-600 transition">My Applications</Link>
      <Link to="/saved-jobs" className="hover:text-purple-600 transition">Saved Jobs</Link>
      
      {/* User Profile Dropdown */}
      <div className="relative dropdown-container">
        <button
          onClick={toggleDropdown}
          className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          <UserCircleIcon className="w-8 h-8 text-purple-600" />
          <span className="text-sm font-medium">Profile</span>
          <ChevronDownIcon className="w-4 h-4" />
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">Welcome back!</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <Link
              to="/profile"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setIsDropdownOpen(false)}
            >
              <UserCircleIcon className="w-4 h-4 mr-3" />
              My Profile
            </Link>
            <Link
              to="/settings"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setIsDropdownOpen(false)}
            >
              <Cog6ToothIcon className="w-4 h-4 mr-3" />
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              <ArrowRightOnRectangleIcon className="w-4 h-4 mr-3" />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );

  // Render navigation for employers
  const renderEmployerNav = () => (
    <nav className="flex items-center space-x-6 text-gray-700 font-medium">
      <Link to="/employer/dashboard" className="hover:text-purple-600 transition">Dashboard</Link>
      <Link to="/employer/jobs" className="hover:text-purple-600 transition">My Jobs</Link>
      <Link to="/employer/applications" className="hover:text-purple-600 transition">Applications</Link>
      
      {/* Create Job Button */}
      <Link
        to="/employer/create-job"
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
      >
        <PlusIcon className="w-4 h-4" />
        <span>Create Job</span>
      </Link>

      {/* Employer Profile Dropdown */}
      <div className="relative dropdown-container">
        <button
          onClick={toggleDropdown}
          className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          <BuildingOfficeIcon className="w-8 h-8 text-purple-600" />
          <div className="text-left">
            <p className="text-sm font-medium">{user.company}</p>
            <p className="text-xs text-gray-500">Employer</p>
          </div>
          <ChevronDownIcon className="w-4 h-4" />
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">{user.company}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <Link
              to="/employer/company-profile"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setIsDropdownOpen(false)}
            >
              <BuildingOfficeIcon className="w-4 h-4 mr-3" />
              Company Profile
            </Link>
            <Link
              to="/employer/settings"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setIsDropdownOpen(false)}
            >
              <Cog6ToothIcon className="w-4 h-4 mr-3" />
              Settings
            </Link>
            <Link
              to="/employer/analytics"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setIsDropdownOpen(false)}
            >
              <Bars3Icon className="w-4 h-4 mr-3" />
              Analytics
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              <ArrowRightOnRectangleIcon className="w-4 h-4 mr-3" />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white shadow">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <UserIcon className="w-6 h-6 text-purple-600" />
        <span className="text-xl font-semibold text-purple-600">ProHire</span>
      </div>

      {/* Conditional Navigation */}
      {!user && renderGuestNav()}
      {user && user.role === 'User' && renderUserNav()}
      {user && user.type === 'employer' && renderEmployerNav()}
    </header>
  );
}