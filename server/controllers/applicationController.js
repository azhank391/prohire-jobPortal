const { Application, Job } = require("../models");

const applicationController = {
  // Submit a new application
  submitApplication: async (req, res) => {
    try {
      const {
        jobId,
        fullName,
        email,
        phoneNumber,
        coverLetter,
        linkedinProfile,
        githubProfile,
        portfolioWebsite,
        earliestStartDate,
        howDidYouHear,
        willingToRelocate
      } = req.body;

      // Use authenticated user's ID
      const userId = req.user.id;
      
      // Validate required fields
      if (!jobId || !fullName || !email || !phoneNumber) {
        return res.status(400).json({
          success: false,
          message: "Missing required fields: jobId, fullName, email, phoneNumber"
        });
      }
      
      // Check if user has already applied
      const existingApplication = await Application.findOne({
        where: { jobId, userId }
      });

      if (existingApplication) {
        return res.status(400).json({
          success: false,
          message: "You have already applied for this job"
        });
      }

      // Get the job to find employerId
      const job = await Job.findByPk(jobId);
      if (!job) {
        return res.status(404).json({ 
          success: false,
          message: "Job not found" 
        });
      }

      // Prevent user from applying if they are also an employer of the same job
      // This check is more robust than the original
      if (req.user.employerId && job.employerId === req.user.employerId) {
        return res.status(400).json({
          success: false,
          message: "You cannot apply to your own job posting"
        });
      }

      const application = await Application.create({
        jobId,
        userId,
        employerId: job.employerId,
        status: 'pending',
        fullName,
        email,
        phoneNumber,
        coverLetter,
        linkedinProfile,
        githubProfile,
        portfolioWebsite,
        earliestStartDate,
        howDidYouHear,
        willingToRelocate
      });

      // Return application with job details
      const applicationWithJob = await Application.findByPk(application.id, {
        include: [{
          model: Job,
          as: 'job',
          attributes: ['title', 'company', 'location', 'type', 'salary']
        }]
      });

      res.status(201).json({
        success: true,
        data: applicationWithJob,
        message: "Application submitted successfully"
      });
    } catch (error) {
      console.error("Error in submitApplication:", error);
      res.status(500).json({
        success: false,
        message: "Error submitting application",
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },}

  // // Get applications for an employer
  // getEmployerApplications: async (req, res) => {
  //   try {
  //     // The route middleware already ensures the employer can only access their own applications
  //     // We can use either the employerId from the token or from params (they should match due to middleware)
  //     const employerId = req.user.employerId;

  //     const applications = await Application.findAll({
  //       where: { employerId },
  //       include: [
  //         {
  //           model: Job,
  //           as: 'job',
  //           attributes: ['title', 'company', 'location', 'type', 'salary', 'createdAt']
  //         },
  //         {
  //           model: User,
  //           as: 'applicant',
  //           attributes: ['name', 'email', 'profilePicture']
  //         }
  //       ],
  //       order: [['createdAt', 'DESC']]
  //     });

  //     // Group applications by status for better organization
  //     const applicationsByStatus = {
  //       pending: applications.filter(app => app.status === 'pending'),
  //       accepted: applications.filter(app => app.status === 'accepted'),
  //       rejected: applications.filter(app => app.status === 'rejected')
  //     };

  //     const summary = {
  //       total: applications.length,
  //       pending: applicationsByStatus.pending.length,
  //       accepted: applicationsByStatus.accepted.length,
  //       rejected: applicationsByStatus.rejected.length
  //     };

  //     res.json({
  //       success: true,
  //       data: applications,
  //       summary,
  //       applicationsByStatus,
  //       message: "Applications retrieved successfully"
  //     });
  //   } catch (error) {
  //     console.error("Error in getEmployerApplications:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Error retrieving applications",
  //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
  //     });
  //   }
  // },

  // // Get applications for a specific job
  // getJobApplications: async (req, res) => {
  //   try {
  //     const { jobId } = req.params;
      
  //     // Verify the job exists and belongs to the employer
  //     const job = await Job.findByPk(jobId);
  //     if (!job) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Job not found"
  //       });
  //     }

  //     if (job.employerId !== req.user.employerId) {
  //       return res.status(403).json({
  //         success: false,
  //         message: "You don't have permission to view these applications"
  //       });
  //     }

  //     const applications = await Application.findAll({
  //       where: { jobId },
  //       include: [
  //         {
  //           model: User,
  //           as: 'applicant',
  //           attributes: ['name', 'email', 'profilePicture']
  //         }
  //       ],
  //       order: [['createdAt', 'DESC']]
  //     });

  //     // Include job details in response
  //     const response = {
  //       job: {
  //         id: job.id,
  //         title: job.title,
  //         company: job.company,
  //         location: job.location,
  //         type: job.type,
  //         salary: job.salary
  //       },
  //       applications,
  //       summary: {
  //         total: applications.length,
  //         pending: applications.filter(app => app.status === 'pending').length,
  //         accepted: applications.filter(app => app.status === 'accepted').length,
  //         rejected: applications.filter(app => app.status === 'rejected').length
  //       }
  //     };

  //     res.json({
  //       success: true,
  //       data: response,
  //       message: "Applications retrieved successfully"
  //     });
  //   } catch (error) {
  //     console.error("Error in getJobApplications:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Error retrieving applications",
  //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
  //     });
  //   }
  // },

  // // Get applications for a user (job seeker)
  // getUserApplications: async (req, res) => {
  //   try {
  //     // The route middleware already ensures the user can only access their own applications
  //     // We can use the userId from the token (it should match params due to middleware)
  //     const userId = req.user.id;

  //     const applications = await Application.findAll({
  //       where: { userId },
  //       include: [
  //         {
  //           model: Job,
  //           as: 'job',
  //           attributes: ['title', 'company', 'location', 'salary', 'type', 'createdAt'],
  //           include: [{
  //             model: Employer,
  //             as: 'employer',
  //             attributes: ['companyName', 'companyEmail', 'companyLogo']
  //           }]
  //         }
  //       ],
  //       order: [['createdAt', 'DESC']]
  //     });

  //     // Organize applications by status
  //     const applicationsByStatus = {
  //       pending: applications.filter(app => app.status === 'pending'),
  //       accepted: applications.filter(app => app.status === 'accepted'),
  //       rejected: applications.filter(app => app.status === 'rejected')
  //     };

  //     const summary = {
  //       total: applications.length,
  //       pending: applicationsByStatus.pending.length,
  //       accepted: applicationsByStatus.accepted.length,
  //       rejected: applicationsByStatus.rejected.length
  //     };

  //     res.json({
  //       success: true,
  //       data: applications,
  //       summary,
  //       applicationsByStatus,
  //       message: "Applications retrieved successfully"
  //     });
  //   } catch (error) {
  //     console.error("Error in getUserApplications:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Error retrieving applications",
  //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
  //     });
  //   }
  // },

  // // Update application status
  // updateApplicationStatus: async (req, res) => {
  //   try {
  //     const { id } = req.params;
  //     const { status, feedback } = req.body; // Added optional feedback field

  //     // Validate status
  //     const validStatuses = ['pending', 'accepted', 'rejected'];
  //     if (!validStatuses.includes(status)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid status value. Must be one of: pending, accepted, rejected"
  //       });
  //     }

  //     // The canAccessApplication middleware already ensures the employer owns this application
  //     const application = await Application.findByPk(id, {
  //       include: [
  //         {
  //           model: Job,
  //           as: 'job',
  //           attributes: ['title', 'company', 'employerId']
  //         },
  //         {
  //           model: User,
  //           as: 'applicant',
  //           attributes: ['name', 'email']
  //         }
  //       ]
  //     });

  //     if (!application) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Application not found"
  //       });
  //     }

  //     // Double-check ownership (though middleware should handle this)
  //     if (application.job.employerId !== req.user.employerId) {
  //       return res.status(403).json({
  //         success: false,
  //         message: "You don't have permission to update this application"
  //       });
  //     }

  //     const oldStatus = application.status;
  //     application.status = status;
      
  //     // Add feedback if provided
  //     if (feedback) {
  //       application.feedback = feedback;
  //     }
      
  //     application.updatedAt = new Date();
  //     await application.save();

  //     // Log status change for audit purposes
  //     console.log(`Application ${id} status changed from '${oldStatus}' to '${status}' by employer ${req.user.employerId}`);

  //     res.json({
  //       success: true,
  //       data: {
  //         ...application.toJSON(),
  //         previousStatus: oldStatus
  //       },
  //       message: `Application status updated to ${status} successfully`
  //     });
  //   } catch (error) {
  //     console.error("Error in updateApplicationStatus:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Error updating application status",
  //       error: process.env.NODE_ENV === 'development' ? error.message : undefined
  //     });
  //   }
  // },

//   // Additional helper method - Get single application details
//   getApplicationById: async (req, res) => {
//     try {
//       const { id } = req.params;
      
//       const application = await Application.findByPk(id, {
//         include: [
//           {
//             model: Job,
//             as: 'job',
//             attributes: ['title', 'company', 'location', 'type', 'salary', 'employerId'],
//             include: [{
//               model: Employer,
//               as: 'employer',
//               attributes: ['companyName', 'companyEmail']
//             }]
//           },
//           {
//             model: User,
//             as: 'applicant',
//             attributes: ['name', 'email', 'profilePicture']
//           }
//         ]
//       });

//       if (!application) {
//         return res.status(404).json({
//           success: false,
//           message: "Application not found"
//         });
//       }

//       // Check if user has permission to view this application
//       const isApplicant = req.user.role === 'user' && req.user.id === application.userId;
//       const isEmployer = req.user.role === 'employer' && req.user.employerId === application.job.employerId;

//       if (!isApplicant && !isEmployer) {
//         return res.status(403).json({
//           success: false,
//           message: "You don't have permission to view this application"
//         });
//       }

//       res.json({
//         success: true,
//         data: application,
//         message: "Application retrieved successfully"
//       });
//     } catch (error) {
//       console.error("Error in getApplicationById:", error);
//       res.status(500).json({
//         success: false,
//         message: "Error retrieving application",
//         error: process.env.NODE_ENV === 'development' ? error.message : undefined
//       });
//     }
//   }
// };

module.exports = applicationController;