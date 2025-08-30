const { where } = require("sequelize");
const { Job,Employer, User,Application } = require("../models"); //  correct model name with destructuring

// ... then use Job.create(...) instead of Jobs.create(...)

// This file contains the controller functions for handling job-related requests
//Get all jobs
const getJobs = async (req, res) => { 
  try { 
    const jobs = await Job.findAll({ 
      attributes: [
        'id', 'title', 'location', 'type', 'tags', 'rating', 
        'company', 'jobLocation', 'salary', 'time', 'posted', 
        'featured', 'jobDescription', 'jobRequirements', 
        'jobResponsibilities', 'jobBenefits', 'hot', 'employerId',
        'createdAt', 'updatedAt'
      ],
      include: [{ 
        model: Employer, 
        as: "employer", 
        attributes: ["companyName", "companyEmail"],
        required: false
      }],
      order: [['createdAt', 'DESC']]
    }); 
    
    const transformedJobs = jobs.map(job => {
      const jsonJob = job.toJSON();

      // Helper function to parse JSON fields safely
      const parseJsonField = (field) => {
        if (typeof field === 'string') {
          try {
            return JSON.parse(field);
          } catch (e) {
            return [];
          }
        }
        return Array.isArray(field) ? field : [];
      };

      // Parse all JSON fields
      const parsedJob = {
        ...jsonJob,
        tags: parseJsonField(jsonJob.tags),
        jobDescription: parseJsonField(jsonJob.jobDescription),
        jobRequirements: parseJsonField(jsonJob.jobRequirements),
        jobResponsibilities: parseJsonField(jsonJob.jobResponsibilities),
        jobBenefits: parseJsonField(jsonJob.jobBenefits),
        companyName: jsonJob.employer?.companyName || 'Unknown Company',
        time: jsonJob.createdAt ? new Date(jsonJob.createdAt).toLocaleDateString() : 'Recently posted'
      };

      return parsedJob;
    });
    res.json(transformedJobs); 
  } catch (err) { 
    console.error("Database error in getJobs:", err); 
    res.status(500).json({ 
      message: "Error retrieving jobs",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    }); 
  } 
};
const postJob = async (req, res) => {
  const {
    title,
    location,
    type,
    tags,
    rating,
    company,
    jobDescription,
    jobRequirements,
    jobResponsibilities,
    jobBenefits,
    jobLocation,
    salary,
    time,
    posted,
    featured,
    hot,
  } = req.body;

  try {
    const newJob = await Job.create({
      title,
      location,
      type,
      rating,
      company,
      jobLocation,
      salary,
      time,
      posted,
      featured,
      hot,
      employerId: req.employer.id,

      // stringify these fields before storing
      tags,
      jobDescription,
      jobRequirements,
      jobResponsibilities,
      jobBenefits,
    });

    res.status(201).json(newJob);
  } catch (err) {
    console.error("Job creation error:", err);
    res.status(500).json({ message: "Error creating job", error: err.message });
  }
};

//get jobs by id
const jobDetails = async (req, res) => {
  try {
    const JobId = req.params.id;
    if (!JobId || isNaN(JobId)) {
      return res.status(400).json({message: "Invalid job ID"});
    }

    const job = await Job.findByPk(JobId, {
      attributes: [
        'id', 'title', 'location', 'type', 'tags', 'rating', 
        'company', 'jobLocation', 'salary', 'time', 'posted', 
        'featured', 'jobDescription', 'jobRequirements', 
        'jobResponsibilities', 'jobBenefits', 'hot', 'employerId',
        'createdAt', 'updatedAt'
      ],
      include: [{ 
        model: Employer, 
        as: "employer", 
        attributes: ["companyName", "companyEmail"],
        required: false
      }]
    });

    if(!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Helper function to parse JSON fields safely
    const parseJsonField = (field) => {
      if (typeof field === 'string') {
        try {
          return JSON.parse(field);
        } catch (e) {
          return [];
        }
      }
      return Array.isArray(field) ? field : [];
    };

    const jsonJob = job.toJSON();
    const transformedJob = {
      ...jsonJob,
      tags: parseJsonField(jsonJob.tags),
      jobDescription: parseJsonField(jsonJob.jobDescription),
      jobRequirements: parseJsonField(jsonJob.jobRequirements),
      jobResponsibilities: parseJsonField(jsonJob.jobResponsibilities),
      jobBenefits: parseJsonField(jsonJob.jobBenefits),
      companyName: jsonJob.employer?.companyName || 'Unknown Company',
      time: jsonJob.createdAt ? new Date(jsonJob.createdAt).toLocaleDateString() : 'Recently posted'
    };
    res.json({transformedJob
    });
  } catch (err) {
    console.error("Error in jobDetails:", err);
    res.status(500).json({ 
      message: "Error retrieving job details",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};
// This controller handles job-related operations such as getting, posting, updating, and deleting jobs
//update a job
const updateJob = async (req, res) => {
  const { id } = req.params;
  try {
    const job = await Job.findByPk(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    const updatedJob = await job.update(req.body);
    res.status(200).json(updatedJob);
  } catch (err) {
    console.error("Job update error:", err);
    res.status(500).json({ message: "Error updating job", error: err.message });
  }
};
const deleteJob = async (req, res) => {
  const { id } = req.params;
  try {
    const job = await Job.findByPk(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    const deletedJob = await job.destroy();
    res.status(200).json("Job deleted successfully", deletedJob);
  } catch (err) {
    console.error("Job deletion error:", err);
    res.status(500).json({ message: "Error deleting job", error: err.message });
  }
};

//this handles the employer job opperations such as getting job applications

const getMyJobApplicants = async (req, res) => {
  try {
    const employerId = req.employer.id;
    const jobId = req.query.jobId; // Get job ID from query parameters
    
    console.log("Employer ID:", employerId);
    console.log("Job ID:", jobId);
    
    if (!employerId) {
      return res.status(400).json({ message: "Invalid employer ID" });
    }

    if (jobId) {
      // If jobId is provided, get that specific job with applications
      const job = await Job.findOne({
        where: { 
          id: jobId,
          employerId: employerId // Ensure this job belongs to the employer
        },
        include: [
          {
            model: Application,
            as: 'applications',
            include: [
              {
                model: User,
                as: 'applicant',
                attributes: ['id', 'firstName', 'lastName', 'email']
              }
            ],
            order: [['createdAt', 'DESC']]
          }
        ]
      });

      if (!job) {
        return res.status(404).json({ message: "Job not found or doesn't belong to you" });
      }

      // Transform the data to match frontend expectations
      const applicants = job.applications.map(app => ({
        id: app.id,
        fullName: `${app.applicant.firstName} ${app.applicant.lastName}`,
        name: `${app.applicant.firstName} ${app.applicant.lastName}`,
        email: app.applicant.email,
        phoneNumber: app.applicant.phoneNumber,
        coverLetter: app.coverLetter,
        resumeUrl: app.resumeUrl,
        status: app.status || 'pending',
        createdAt: app.createdAt
      }));

      console.log("Found applicants:", applicants.length);
      return res.json(applicants);
    }

    // If no specific jobId, get all jobs with their applications
    const jobsWithApplicants = await Job.findAll({
      where: { employerId: employerId },
      include: [
        {
          model: Application,
          as: 'applications',
          attributes: [
        'id',
        'userId', 
        'status',
        'fullName',
        'email',
        'phoneNumber', // This should be here, not in the nested applicant
        'resumeCV',
        'coverLetter',
        'linkedinProfile',
        'githubProfile',
        'portfolioWebsite',
        'earliestStartDate',
        'howDidYouHear',
        'willingToRelocate',
        'createdAt',
        'updatedAt'
      ],
          include: [
            {
              model: User,
              as: 'applicant',
              attributes: ['id', 'firstName', 'lastName', 'email']
            }
          ],
          order: [['createdAt', 'DESC']]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(jobsWithApplicants);
  } catch (err) {
    console.error("Error in getMyJobApplicants:", err);
    res.status(500).json({
      message: "Error retrieving job applicants",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};
const getAllJobsByEmployer = async (req, res) => {
  try {
    const employerId = req.employer.id; // or from req.user.id if authenticated
    const jobs = await Job.findAll({
      where: { employerId },
      include: [
        {
          model: Employer,
          as: 'employer',
          attributes: ['id', 'companyName', 'companyEmail'] // optional fields to include
        }
      ]
    });

    res.status(200).json({ jobs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error while fetching jobs' });
  }
};

//get jobs the user applied for 
// routes/applications.js or routes/jobs.js
const getUserApplications = async (req, res) => {
  try {
    const applications = await Application.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Job,
          as: 'job',
          attributes: ['id', 'title', 'company', 'location', 'salary', 'type']
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Export the controller functions
module.exports = {
  getJobs,
  postJob,
  jobDetails,
  deleteJob,
  updateJob,
  getMyJobApplicants,
  getAllJobsByEmployer,
  getUserApplications
};
