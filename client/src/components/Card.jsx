import React, { useState } from 'react';
import { MapPin, Clock, Star, Bookmark, Calendar } from 'lucide-react';
import image from '../assets/images/google-icon-logo-svgrepo-com.svg';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveJob = async () => {
    try {
      const response = await fetch(`http://localhost:3000/saveJobs/save/${job.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      const result = await response.json();
      if (result.saved) {
        alert(result.message);
        setIsSaved(true);
      } else {
        alert('Something went wrong.');
      }
    } catch (error) {
      console.error('Error saving job:', error);
      alert('Failed to save job.');
    }
  };

  return (
    <div className={`bg-white rounded-lg border ${job.featured ? 'border-blue-200 border-l-4 border-l-blue-500' : 'border-gray-200'} p-6 m-4 hover:shadow-md`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 gap-3.5">
          {/* Company Logo */}
          <div className="w-12 h-12 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            <img src={image} alt="Company Logo" />
          </div>

          {/* Job Details */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
              {job.featured && (
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                  Featured
                </span>
              )}
              {job.hot && (
                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                  Hot
                </span>
              )}
            </div>

            <div className="flex items-center space-x-1 mb-2">
              <span className="text-gray-600 font-medium">{job.companyName}</span>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">{job.rating}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{job.time}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Salary and Actions */}
        <div className="text-right" style={{ borderLeft: '2px solid #d9d9d9', padding: '10px' }}>
          <div className="text-lg font-semibold text-gray-900 mb-2">{job.salary}</div>
          <div className="flex flex-col space-y-2">
            <button
              onClick={handleSaveJob}
              className="flex items-center justify-center space-x-1 text-gray-500 hover:text-gray-700 text-sm"
              disabled={isSaved}
            >
              <Bookmark className="w-4 h-4" />
              <span>{isSaved ? 'Saved' : 'Save Job'}</span>
            </button>
            <Link
              to={`/jobs/${job.id}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium text-sm transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
