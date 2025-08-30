import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import React, { useState, useEffect } from "react";
import {
  FaPlus,
  FaBriefcase,
  FaEye,
  FaEdit,
  FaTrash,
  FaMapMarkerAlt,
  FaDollarSign,
  FaClock,
  FaUsers,
  FaEnvelope,
  FaPhone,
  FaDownload,
  FaCheck,
  FaTimes,
  FaBuilding,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [showAddJob, setShowAddJob] = useState(false);
  const [employerData, setEmployerData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedEmployerData = localStorage.getItem("employerData");
    if (storedEmployerData) {
      setEmployerData(JSON.parse(storedEmployerData));
    }

    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("employerToken");
      if (!token) {
        window.location.href = "/employer/login";
        return;
      }

      console.log("Fetching jobs with token:", token.substring(0, 20) + "...");

      const jobsResponse = await fetch("http://localhost:3000/jobs/my-jobs", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const jobsData = await jobsResponse.json();
      
      if (!jobsResponse.ok) {
        console.error("Failed to fetch jobs:", jobsData);
        throw new Error(jobsData.message || "Failed to fetch jobs");
      }
      
      console.log("Jobs response:", jobsData);
      
      // Backend returns { jobs: [...] }, so we need to access the jobs property
      if (jobsData.jobs && Array.isArray(jobsData.jobs)) {
        setJobs(jobsData.jobs);
      } else if (Array.isArray(jobsData)) {
        setJobs(jobsData);
      } else {
        console.error("Unexpected jobs data format:", jobsData);
        setJobs([]);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setError("Failed to fetch jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId) => {
    setLoadingApplicants(true);
    setError(null);
    
    try {
      const token = localStorage.getItem("employerToken");
      if (!token) {
        throw new Error("No authentication token found");
      }

      console.log("Fetching applicants for job:", jobId);

      const response = await fetch(`http://localhost:3000/jobs/my-job-applicants?jobId=${jobId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const applicantsData = await response.json();
      
      if (!response.ok) {
        console.error("Failed to fetch applicants:", applicantsData);
        throw new Error(applicantsData.message || "Failed to fetch applicants");
      }
      
      console.log("Applicants response:", applicantsData);
      
      setApplications(Array.isArray(applicantsData) ? applicantsData : []);
    } catch (error) {
      console.error("Error fetching applicants:", error);
      setError("Failed to fetch applicants. Please try again.");
      setApplications([]);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleViewApplicants = (job) => {
    console.log("Viewing applicants for job:", job);
    setSelectedJob(job);
    fetchApplicants(job.id);
  };

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("employerToken");
    localStorage.removeItem("employerRefreshToken");
    localStorage.removeItem("employerData");
    window.location.href = "/employer/login";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "reviewed":
        return "bg-blue-100 text-blue-800";
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem("employerToken");
      const response = await fetch(`http://localhost:3000/applications/${applicationId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        // Refresh applicants list
        fetchApplicants(selectedJob.id);
        // Show success message
        console.log(`Application ${status} successfully`);
      } else {
        const errorData = await response.json();
        console.error("Failed to update application status:", errorData);
      }
    } catch (error) {
      console.error("Error updating application status:", error);
    }
  };

  // Calculate total applicants from jobs data
  const totalApplicants = Array.isArray(jobs)
    ? jobs.reduce((sum, job) => sum + (job.applicantCount || 0), 0)
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <Header />
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <FaBuilding className="text-purple-600 text-2xl mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {employerData?.companyName || "Employer Dashboard"}
                </h1>
                <p className="text-sm text-gray-500">
                  {employerData?.industry}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                to="/jobs/post-Job" 
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center"
              >
                <FaPlus className="mr-2" />
                Add New Job
              </Link>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <FaBriefcase className="text-purple-600 text-2xl mr-4" />
              <div>
                <p className="text-gray-500 text-sm">Total Jobs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {jobs.length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <FaUsers className="text-green-600 text-2xl mr-4" />
              <div>
                <p className="text-gray-500 text-sm">Total Applicants</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalApplicants}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <FaClock className="text-blue-600 text-2xl mr-4" />
              <div>
                <p className="text-gray-500 text-sm">Active Jobs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {jobs.filter((job) => job.status === "Active" || job.status === "active" || !job.status).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.length === 0 ? (
            <div className="col-span-full bg-white rounded-lg shadow-sm p-12 text-center">
              <FaBriefcase className="text-gray-300 text-4xl mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No jobs posted yet</p>
              <Link
                to="/jobs/post-Job"
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 inline-flex items-center"
              >
                <FaPlus className="mr-2" />
                Post Your First Job
              </Link>
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  {/* Job Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {job.title}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          job.status === "Active" || job.status === "active" || !job.status
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {job.status || "Active"}
                      </span>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        className="p-2 text-gray-600 hover:bg-gray-50 rounded"
                        title="Edit Job"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Delete Job"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-500 text-sm">
                      <FaMapMarkerAlt className="mr-2" />
                      {job.location || job.jobLocation}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <FaDollarSign className="mr-2" />
                      {job.salary}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <FaClock className="mr-2" />
                      {job.type}
                    </div>
                  </div>

                  {/* Job Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {job.jobDescription}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <FaUsers className="mr-1" />
                      {job.applicantCount || 0} applicants
                    </span>
                    <span>
                      {job.posted || (job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "")}
                    </span>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleViewApplicants(job)}
                    className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 flex items-center justify-center"
                  >
                    <FaEye className="mr-2" />
                    See All Applicants
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Job Applicants Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  Applicants for "{selectedJob.title}"
                </h2>
                <button
                  onClick={() => {
                    setSelectedJob(null);
                    setApplications([]);
                    setError(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes />
                </button>
              </div>
            </div>
            <div className="p-6">
              {error && (
                <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              
              {loadingApplicants ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
                  <p className="mt-2 text-gray-600">Loading applicants...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.length > 0 ? (
                    applications.map((application) => (
                      <div
                        key={application.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <h3 className="font-semibold text-gray-900 mr-3">
                                {application.fullName || application.name}
                              </h3>
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                  application.status
                                )}`}
                              >
                                {application.status || 'pending'}
                              </span>
                            </div>
                            <div className="flex items-center text-gray-500 text-sm space-x-4 mb-2">
                              <span className="flex items-center">
                                <FaEnvelope className="mr-1" />
                                {application.email}
                              </span>
                              {application.phoneNumber && (
                                <span className="flex items-center">
                                  <FaPhone className="mr-1" />
                                  {application.phoneNumber}
                                </span>
                              )}
                            </div>
                            {application.coverLetter && (
                              <p className="text-gray-600 text-sm mb-2">
                                <strong>Cover Letter:</strong> {application.coverLetter}
                              </p>
                            )}
                            <p className="text-sm text-gray-500">
                              Applied on {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : ""}
                            </p>
                          </div>
                          <div className="flex flex-col space-y-2 ml-4">
                            {application.resumeUrl && (
                              <a
                                href={application.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                              >
                                <FaDownload className="mr-1" />
                                Resume
                              </a>
                            )}
                            <div className="flex space-x-1">
                              <button
                                onClick={() => updateApplicationStatus(application.id, 'accepted')}
                                className="p-1 text-green-600 hover:bg-green-50 rounded"
                                title="Accept"
                                disabled={application.status === 'accepted'}
                              >
                                <FaCheck />
                              </button>
                              <button
                                onClick={() => updateApplicationStatus(application.id, 'rejected')}
                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                                title="Reject"
                                disabled={application.status === 'rejected'}
                              >
                                <FaTimes />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No applications for this job yet.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
    <Footer />
    </>
  );
}