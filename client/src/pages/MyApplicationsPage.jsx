import { useState, useEffect } from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaDollarSign, FaClock, FaCalendarAlt, FaUser, FaEnvelope, FaPhone } from 'react-icons/fa';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch('http://localhost:3000/jobs/my-applications', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = await response.json();
        setApplications(data);
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'interview':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
    <Header />
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Applications</h1>
        <p className="text-gray-600">Track the status of your job applications</p>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-12">
          <FaBriefcase className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No applications yet</h3>
          <p className="text-gray-600">Start applying to jobs to see them here!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => (
            <div key={app.id} className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {app.job.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-2">
                    <FaBriefcase className="mr-2 text-sm" />
                    <span className="font-medium">{app.job.company}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(app.status)}`}>
                  {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                </span>
              </div>

              {/* Job Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center text-gray-600">
                  <FaMapMarkerAlt className="mr-2 text-sm" />
                  <span>{app.job.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaDollarSign className="mr-2 text-sm" />
                  <span>{app.job.salary}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaClock className="mr-2 text-sm" />
                  <span>{app.job.type}</span>
                </div>
              </div>

              {/* Application Details */}
              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-3">Application Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <FaUser className="mr-2" />
                    <span>{app.fullName}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaEnvelope className="mr-2" />
                    <span>{app.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaPhone className="mr-2" />
                    <span>{app.phoneNumber}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaCalendarAlt className="mr-2" />
                    <span>Applied: {formatDate(app.createdAt)}</span>
                  </div>
                </div>
                
                {/* Additional Info */}
                <div className="mt-4 space-y-2">
                  {app.earliestStartDate && (
                    <div className="text-sm text-gray-600">
                      <strong>Earliest Start Date:</strong> {formatDate(app.earliestStartDate)}
                    </div>
                  )}
                  {app.howDidYouHear && (
                    <div className="text-sm text-gray-600">
                      <strong>How did you hear about us:</strong> {app.howDidYouHear}
                    </div>
                  )}
                  {app.willingToRelocate !== null && (
                    <div className="text-sm text-gray-600">
                      <strong>Willing to relocate:</strong> {app.willingToRelocate ? 'Yes' : 'No'}
                    </div>
                  )}
                  {app.coverLetter && (
                    <div className="text-sm text-gray-600">
                      <strong>Cover Letter:</strong> 
                      <p className="mt-1 text-gray-700 bg-gray-50 p-2 rounded">
                        {app.coverLetter}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    <Footer />
    </>
  );
};

export default MyApplications;