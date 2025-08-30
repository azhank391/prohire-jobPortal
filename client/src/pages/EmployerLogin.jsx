import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import React from "react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import { Link } from "react-router-dom";

export default function EmployerLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Form data state
  const [formData, setFormData] = useState({
    companyEmail: "",
    password: "",
    rememberMe: false
  });

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      console.log('Sending login request...'); // Debug log
      const response = await fetch('http://localhost:3000/employer/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyEmail: formData.companyEmail,
          password: formData.password
        })
      });

      console.log('Response status:', response.status); // Debug log
      const result = await response.json();
      console.log('Response data:', result); // Debug log
      console.log('Validation errors:', result.errors); // Debug log for validation errors

      if (response.ok && result.success) {
        // Success - store the tokens and employer data
        localStorage.setItem('employerToken', result.data.accessToken);
        localStorage.setItem('employerRefreshToken', result.data.refreshToken);
        localStorage.setItem('employerData', JSON.stringify(result.data.employer));
        setFormData({
          companyEmail: "",
          password: "",
          rememberMe: false
        });
        // Redirect to employer dashboard
        window.location.href = '/employer/dashboard';
        // Or use React Router: navigate('/employer/dashboard');
      } else {
        // Handle validation or other errors
        if (result.errors && result.errors.length > 0) {
          // Show first validation error
          setError(result.errors[0].msg || result.errors[0].message);
        } else {
          setError(result.message || 'Login failed');
        }

      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-center mb-2">Welcome Back, Employer!</h2>
          <p className="text-sm text-gray-500 text-center mb-6">Sign in to manage your job postings</p>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">Company Email</label>
              <div className="flex items-center border rounded-md px-3 py-2 bg-gray-50">
                <FaEnvelope className="text-gray-400 mr-2" />
                <input
                  type="email"
                  name="companyEmail"
                  value={formData.companyEmail}
                  onChange={handleInputChange}
                  placeholder="employer@example.com"
                  className="w-full bg-transparent focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <div className="flex items-center border rounded-md px-3 py-2 bg-gray-50">
                <FaLock className="text-gray-400 mr-2" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full bg-transparent focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="ml-2 text-sm text-gray-600 hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="mr-2" 
                />
                Remember me
              </label>
              <a href="#" className="text-purple-600 hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition disabled:opacity-50"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between">
            <hr className="w-1/4 border-gray-300" />
            <span className="text-gray-400 text-sm">Or continue with</span>
            <hr className="w-1/4 border-gray-300" />
          </div>

          <div className="mt-4 flex justify-between gap-2">
            <button className="w-1/2 flex items-center justify-center border px-4 py-2 rounded-md">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 mr-2" />
              Google
            </button>
            <button className="w-1/2 flex items-center justify-center border px-4 py-2 rounded-md">
              <img src="https://www.svgrepo.com/show/448234/linkedin.svg" alt="LinkedIn" className="w-5 h-5 mr-2" />
              LinkedIn
            </button>
          </div>

          <Link to="/employer/register" className="text-center text-sm mt-6">
            Don't have an account? <span className="text-purple-600 hover:underline">Sign up</span>
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}