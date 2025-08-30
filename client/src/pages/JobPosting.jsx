import React, { useState } from "react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import {
  Plus,
  X,
  Building,
  MapPin,
  DollarSign,
} from "lucide-react";
import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
// Job Creation Form Component
const JobCreationForm = ({ onClose, onJobCreated }) => {
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    jobLocation: "",
    type: "Full-time",
    salary: "",
    rating: "",
    jobDescription: "",
    tags: [],
    jobResponsibilities: [],
    jobRequirements: [],
    jobBenefits: [],
    time: "",
    posted: new Date().toISOString().split("T")[0],
    featured: false,
    hot: false,
  });

  const [currentTag, setCurrentTag] = useState("");
  const [currentResponsibility, setCurrentResponsibility] = useState("");
  const [currentRequirement, setCurrentRequirement] = useState("");
  const [currentBenefit, setCurrentBenefit] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const Navigate = useNavigate();
  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      const employerToken = localStorage.getItem("employerToken");
      if (!employerToken) {
        alert("You must be logged in to post a job.");
        Navigate("/employer/login"); // Redirect to login page
        return;
      }
    };
    checkAuth();
  }, []);
  const handleInputChange = (field, value) => {
    setJobData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addItem = (field, value, resetField) => {
    if (value.trim()) {
      setJobData((prev) => ({
        ...prev,
        [field]: [...prev[field], value.trim()],
      }));
      resetField("");
    }
  };

  const removeItem = (field, index) => {
    setJobData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  // const handleSubmit = async () => {
  //   // Validate required fields
  //   if (
  //     !jobData.title ||
  //     !jobData.company ||
  //     !jobData.location ||
  //     !jobData.salary ||
  //     !jobData.jobDescription
  //   ) {
  //     alert("Please fill in all required fields");
  //     return;
  //   }

  //   setIsSubmitting(true);

  //   // Prepare data for submission
  //   const formData = {
  //     ...jobData
  //   };
  //   console.log("Form Data:", formData);

  //   try {
  //     const token = localStorage.getItem("employerToken");

  //     const response = await fetch("http://localhost:3000/jobs/post-Job", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         ...(token && { Authorization: `Bearer ${token}` }),
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     if (response.ok) {
  //       const result = await response.json();
  //       alert("Job posted successfully!");
  //       onJobCreated?.(result); // Callback to refresh job list
  //       Navigate("/employer/dashboard"); // Redirect to dashboard
  //     } else {
  //       const error = await response.json();
  //       alert(`Error posting job: ${error.message || "Unknown error"}`);
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     alert("Error posting job. Please try again.");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };
// FRONTEND - handleSubmit function (UPDATED WITH DEBUG)
// FRONTEND - Enhanced debugging for form data collection
const handleSubmit = async () => {
  // Validate required fields
  if (
    !jobData.title ||
    !jobData.company ||
    !jobData.location ||
    !jobData.salary ||
    !jobData.jobDescription
  ) {
    alert("Please fill in all required fields");
    return;
  }

  setIsSubmitting(true);

  // Prepare data for submission
  const formData = {
    ...jobData
  };
  try {
    const token = localStorage.getItem("employerToken");

    const response = await fetch("http://localhost:3000/jobs/post-Job", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      const result = await response.json();
      alert("Job posted successfully!");
      onJobCreated?.(result);
      Navigate("/employer/dashboard");
    } else {
      const error = await response.json();
      alert(`Error posting job: ${error.message || "Unknown error"}`);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Error posting job. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};

  const jobTypes = [
    "Full-time",
    "Part-time",
    "Contract",
    "Internship",
    "Remote",
  ];

  return (
    <div className="max-h-[80vh] overflow-y-auto">
      <div className="space-y-6 p-6">
        {/* Basic Information */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Building className="w-4 h-4 mr-2" />
            Basic Information
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={jobData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                placeholder="e.g. Senior Frontend Developer"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={jobData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                placeholder="e.g. TechCorp Solutions"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  required
                  value={jobData.location}
                  onChange={(e) =>
                    handleInputChange("location", e.target.value)
                  }
                  placeholder="e.g. New York, NY"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Work Type
              </label>
              <input
                type="text"
                value={jobData.jobLocation}
                onChange={(e) =>
                  handleInputChange("jobLocation", e.target.value)
                }
                placeholder="e.g. Remote, On-site, Hybrid"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Type *
              </label>
              <select
                required
                value={jobData.type}
                onChange={(e) => handleInputChange("type", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Salary Range *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  required
                  value={jobData.salary}
                  onChange={(e) => handleInputChange("salary", e.target.value)}
                  placeholder="e.g. $90,000 - $120,000"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={jobData.featured}
                onChange={(e) =>
                  handleInputChange("featured", e.target.checked)
                }
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Featured Job</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={jobData.hot}
                onChange={(e) => handleInputChange("hot", e.target.checked)}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="ml-2 text-sm text-gray-700">Hot Job 🔥</span>
            </label>
          </div>
        </div>

        {/* Job Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Job Description *
          </label>
          <textarea
            required
            rows={4}
            value={jobData.jobDescription}
            onChange={(e) =>
              handleInputChange("jobDescription", e.target.value)
            }
            placeholder="Provide a detailed description of the role..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Skills/Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Required Skills
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={currentTag}
              onChange={(e) => setCurrentTag(e.target.value)}
              placeholder="Add a skill"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addItem("tags", currentTag, setCurrentTag);
                }
              }}
            />
            <button
              type="button"
              onClick={() => addItem("tags", currentTag, setCurrentTag)}
              className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-1">
            {jobData.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeItem("tags", index)}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Quick Lists */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Responsibilities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Key Responsibilities
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={currentResponsibility}
                onChange={(e) => setCurrentResponsibility(e.target.value)}
                placeholder="Add responsibility"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addItem(
                      "jobResponsibilities",
                      currentResponsibility,
                      setCurrentResponsibility
                    );
                  }
                }}
              />
              <button
                type="button"
                onClick={() =>
                  addItem(
                    "jobResponsibilities",
                    currentResponsibility,
                    setCurrentResponsibility
                  )
                }
                className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1 max-h-24 overflow-y-auto">
              {jobData.jobResponsibilities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-2 rounded text-sm"
                >
                  <span className="flex-1 truncate">{item}</span>
                  <button
                    type="button"
                    onClick={() => removeItem("jobResponsibilities", index)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Requirements
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={currentRequirement}
                onChange={(e) => setCurrentRequirement(e.target.value)}
                placeholder="Add requirement"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addItem(
                      "jobRequirements",
                      currentRequirement,
                      setCurrentRequirement
                    );
                  }
                }}
              />
              <button
                type="button"
                onClick={() =>
                  addItem(
                    "jobRequirements",
                    currentRequirement,
                    setCurrentRequirement
                  )
                }
                className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1 max-h-24 overflow-y-auto">
              {jobData.jobRequirements.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-2 rounded text-sm"
                >
                  <span className="flex-1 truncate">{item}</span>
                  <button
                    type="button"
                    onClick={() => removeItem("jobRequirements", index)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
            {/* Benefits */}
            {/* Benefits */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Benefits
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={currentBenefit}
                  onChange={(e) => setCurrentBenefit(e.target.value)}
                  placeholder="Add benefit"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addItem("jobBenefits", currentBenefit, setCurrentBenefit);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    addItem("jobBenefits", currentBenefit, setCurrentBenefit)
                  }
                  className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1 max-h-24 overflow-y-auto">
                {jobData.jobBenefits.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 p-2 rounded text-sm"
                  >
                    <span className="flex-1 truncate">{item}</span>
                    <button
                      type="button"
                      onClick={() => removeItem("jobBenefits", index)}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/*Benefits*/}
        
      </div>

      {/* Submit Buttons */}
      <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition duration-200 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200 font-medium disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Posting...
            </>
          ) : (
            "Post Job"
          )}
        </button>
      </div>
    </div>
  );
};

// Main Component with Modal
export default function JobDashboard() {
  const [showAddJob, setShowAddJob] = useState(false);
  const [jobs, setJobs] = useState([]);

  const handleJobCreated = (newJob) => {
    // Add the new job to the jobs list
    setJobs((prev) => [newJob, ...prev]);
    // You might want to refresh the jobs list from API instead
    // fetchJobs();
  };

  return (
    <>
    <Header />
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Job Dashboard</h1>
        <button
          onClick={() => setShowAddJob(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Job
        </button>
      </div>

      {/* Job List Placeholder */}
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Your jobs will appear here...</p>
      </div>

      {/* Add Job Modal */}
      {showAddJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold">Add New Job</h2>
              <button
                onClick={() => setShowAddJob(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <JobCreationForm
              onClose={() => setShowAddJob(false)}
              onJobCreated={handleJobCreated}
            />
          </div>
        </div>
      )}
    </div>
    <Footer />
    </>
  );
}
