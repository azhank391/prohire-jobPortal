import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Star,
  Upload,
} from "lucide-react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import { useParams } from "react-router-dom";

export default function JobPortal() {
  const [currentView, setCurrentView] = useState("details"); // 'details' or 'application'
  const [applicationData, setApplicationData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    resumeCV: "",
    coverLetter: "",
    linkedinProfile: "",
    githubProfile: "",
    portfolioWebsite: "",
    earliestStartDate: "",
    howDidYouHear: "",
    willingToRelocate: false,
  });

  const { id } = useParams();

  const [jobDetails, setJobDetails] = useState({
    tags: [],
    jobResponsibilities: [],
    jobRequirements: [],
    jobBenefits: [],
  });

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/jobs/job-details/${id}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const result = await response.json();
        if (result.transformedJob) {
          setJobDetails(result.transformedJob);
          console.log(
            "Job details fetched successfully:",
            result.transformedJob
          );
        } else {
          throw new Error(result.message || "Failed to fetch job details");
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
        setJobDetails({
          tags: [],
          jobResponsibilities: [],
          jobRequirements: [],
          jobBenefits: [],
        });
      }
    };

    if (id) {
      fetchJobDetails();
    }
  }, [id]);

  // Optimized input change handler using useCallback
  const handleInputChange = useCallback((field, value) => {
    setApplicationData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

   const handleApplicationSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields before submission
    if (!applicationData.fullName || !applicationData.email || !applicationData.phoneNumber) {
      alert("Please fill in all required fields: Full Name, Email, and Phone Number");
      return;
    }

    if (!id) {
      console.error("Job ID is missing");
      alert("Job ID is missing. Please try again.");
      return;
    }

    try {
      // Include jobId in the submission data
      const submissionData = {
        ...applicationData,
        jobId: parseInt(id) // Convert to integer as backend expects
      };

      console.log("Submitting application data:", submissionData);

      const response = await fetch(
        "http://localhost:3000/applications/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(submissionData),
        }
      );

      const result = await response.json();
      if (result.success) {
        console.log("Application submitted successfully:", result.data);
        alert("Application submitted successfully!");
        window.location.href = "/";
      } else {
        throw new Error(result.message || "Failed to submit application");
      }
    } catch (error) {
      console.error("Error submitting application:", error);
      alert(`Error submitting application: ${error.message}`);
    }
  };

  // Memoized job header component to prevent re-renders
  const JobHeader = useMemo(() => (
    <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 bg-white rounded-lg border flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {jobDetails?.title}
            </h1>
            <div className="text-gray-600 mb-2">
              {jobDetails?.company} • {jobDetails?.rating} ⭐
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {jobDetails?.location}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {jobDetails?.type || jobDetails?.employmentType}
              </div>
              <div>{jobDetails?.postedDate || "2 days ago"}</div>
              <div className="flex items-center">
                <DollarSign className="w-4 h-4 mr-1" />
                {jobDetails?.salary || jobDetails?.salaryRange}
              </div>
            </div>
          </div>
        </div>
        {currentView === "details" ? (
          <button
            onClick={() => setCurrentView("application")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
          >
            Apply Now
          </button>
        ) : (
          <button
            onClick={() => setCurrentView("details")}
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition duration-200"
          >
            View Details
          </button>
        )}
      </div>
    </div>
  ), [jobDetails, currentView]);

  // Memoized breadcrumb component
  const Breadcrumb = useMemo(() => (
    <div className="bg-white border-b px-6 py-3">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-gray-500">
          <span>Home</span> <span className="mx-2">/</span>
          <span>Jobs</span> <span className="mx-2">/</span>
          <span className="text-gray-900">{jobDetails?.title}</span>
        </nav>
      </div>
    </div>
  ), [jobDetails?.title]);

  const JobDetailsContent = () => (
    <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Job Description
      </h2>
      <p className="text-gray-600 leading-relaxed mb-6">
        {jobDetails?.jobDescription}
      </p>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Key Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {jobDetails?.tags.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Responsibilities
        </h3>
        <ul className="space-y-2 text-gray-600">
          {jobDetails.jobResponsibilities &&
            jobDetails.jobResponsibilities.map(
              (responsibility, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {responsibility}
                </li>
              )
            )}
        </ul>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Requirements
        </h3>
        <ul className="space-y-2 text-gray-600">
          {jobDetails.jobRequirements &&
            jobDetails.jobRequirements.map((requirement, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                {requirement}
              </li>
            ))}
        </ul>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Benefits
        </h3>
        <ul className="space-y-2 text-gray-600">
          {jobDetails.jobBenefits &&
            jobDetails.jobBenefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                {benefit}
              </li>
            ))}
        </ul>
      </div>

      <button
        onClick={() => setCurrentView("application")}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
      >
        Apply for this Position
      </button>
    </div>
  );

  const SimilarJobs = () => (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Similar Jobs You Might Like
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-12 h-12 bg-white rounded-lg border flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                React Developer
              </h3>
              <p className="text-gray-600 text-sm">WebCorp Solutions</p>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                <span>4.7</span>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-500 mb-4">
            Remote • Full-time
          </div>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View Details
          </button>
        </div>

        <div className="border rounded-lg p-6">
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-12 h-12 bg-white rounded-lg border flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                Frontend Engineer
              </h3>
              <p className="text-gray-600 text-sm">DigitalCraft Inc.</p>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                <span>4.9</span>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-500 mb-4">
            San Francisco, CA • Full-time
          </div>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );

  // Memoized application form to prevent unnecessary re-renders
  const ApplicationForm = useMemo(() => (
    <form onSubmit={handleApplicationSubmit}>
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-8">
          Application Form
        </h2>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Personal Information
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={applicationData.fullName}
                onChange={(e) =>
                  handleInputChange("fullName", e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={applicationData.email}
                onChange={(e) =>
                  handleInputChange("email", e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={applicationData.phoneNumber}
                onChange={(e) =>
                  handleInputChange("phoneNumber", e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resume/CV *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition duration-200">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Upload Resume (PDF, DOC, DOCX)
                </p>
                <input
                  type="text"
                  name="resumeCV"
                  value={applicationData.resumeCV}
                  onChange={(e) =>
                    handleInputChange("resumeCV", e.target.value)
                  }
                  className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="File path or URL"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Additional Information
          </h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cover Letter
            </label>
            <textarea
              name="coverLetter"
              value={applicationData.coverLetter}
              onChange={(e) =>
                handleInputChange("coverLetter", e.target.value)
              }
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              LinkedIn Profile
            </label>
            <input
              type="url"
              name="linkedinProfile"
              value={applicationData.linkedinProfile}
              onChange={(e) =>
                handleInputChange("linkedinProfile", e.target.value)
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub Profile
            </label>
            <input
              type="url"
              name="githubProfile"
              value={applicationData.githubProfile}
              onChange={(e) =>
                handleInputChange("githubProfile", e.target.value)
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Portfolio Website
            </label>
            <input
              type="url"
              name="portfolioWebsite"
              value={applicationData.portfolioWebsite}
              onChange={(e) =>
                handleInputChange("portfolioWebsite", e.target.value)
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Earliest Start Date
            </label>
            <input
              type="date"
              name="earliestStartDate"
              value={applicationData.earliestStartDate}
              onChange={(e) =>
                handleInputChange("earliestStartDate", e.target.value)
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How did you hear about us?
            </label>
            <input
              type="text"
              name="howDidYouHear"
              value={applicationData.howDidYouHear}
              onChange={(e) =>
                handleInputChange("howDidYouHear", e.target.value)
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="mb-8">
          <label className="flex items-start">
            <input
              type="checkbox"
              name="willingToRelocate"
              checked={applicationData.willingToRelocate}
              onChange={(e) =>
                handleInputChange("willingToRelocate", e.target.checked)
              }
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
            />
            <span className="ml-3 text-sm text-gray-700">
              I am willing to relocate if necessary
            </span>
          </label>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-xs">i</span>
            </div>
            <p className="ml-3 text-sm text-blue-800">
              By submitting this application, I certify that all information
              provided is accurate and complete to the best of my knowledge.
              I understand that any false statements or omissions may
              disqualify me from further consideration for employment.
            </p>
          </div>
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => setCurrentView("details")}
            className="flex items-center text-gray-600 hover:text-gray-800 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Details
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
          >
            Submit Application
          </button>
        </div>
      </div>
    </form>
  ), [applicationData, handleInputChange, handleApplicationSubmit]);

  console.log("rendering", currentView);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {Breadcrumb}
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        {JobHeader}
        
        {currentView === "details" ? (
          <>
            <JobDetailsContent />
            <SimilarJobs />
          </>
        ) : (
          ApplicationForm
        )}
      </div>
      
      <Footer />
    </div>
  );
}