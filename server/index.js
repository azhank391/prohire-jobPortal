const express = require("express");
const router = require("./routes/jobRoutes");
const cors = require("cors");
const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies
//Job routes
// In your main app.js or server.js
const employerAuthRoutes = require('./routes/employerAuthRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const savedJobsRoutes = require('./routes/savedJobsRoutes');
// Add the route
const authRoutes = require("./routes/loginRoutes");
const jobRoutes = require("./routes/jobRoutes");
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/auth", authRoutes); // Authentication routes
app.use("/jobs", jobRoutes); // Job routes
app.use("/employer/", employerAuthRoutes); // Employer authentication routes
app.use("/applications", applicationRoutes); // Application routes
app.use("/saveJobs", savedJobsRoutes); // Save Jobs routes
//set the port
const port = 3000;
//start the server
app.listen(port,()=>{
    console.log(`The server is running at ${port}`);
});


