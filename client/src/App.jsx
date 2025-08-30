import React from 'react'
import { Router, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import JobDetailsPage from './pages/JobDetailsPage'
import JobSeekerAuth from '../src/pages/JobSeekerAuth'
import RegisterJobSeekerPage from './pages/RegisterJobSeekerPage'
import CompanyRegistration from './pages/CompanyRegistration'
import EmployerLogin from './pages/EmployerLogin'
import EmployerDashboard from './pages/EmployerDashboard'
import JobPosting from './pages/JobPosting'
import MyApplications from './pages/MyApplicationsPage'
// import SavedJobs from './pages/SavedJobs';
function App() {
  return (
    <div>
      
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/companyRegistration" element={<CompanyRegistration />} />
          <Route path="/login" element={<JobSeekerAuth />} />
          <Route path="/register" element={<RegisterJobSeekerPage />} />
          <Route path="/employer/login" element={<EmployerLogin />} />
          <Route path="/jobs/:id" element={<JobDetailsPage />} />
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/jobs/post-job" element={<JobPosting />} />
          <Route path="/my-applications" element={<MyApplications />} />
          {/* <Route path="/saved-jobs" element={<SavedJobs />} /> */}
        </Routes>
    </div>
  )
}

export default App