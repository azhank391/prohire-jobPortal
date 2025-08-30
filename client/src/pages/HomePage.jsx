import React from "react";
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Card from "../components/Card";
import Header from "../components/Layout/Header";
import HeroSection from "../components/Layout/HeroSection";
import ViewAllJobs from "../components/Layout/ViewAllJobs";
import Footer from "../components/Layout/Footer";

function HomePage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://localhost:3000/jobs/get-Jobs");
        const data = await response.json();

        // Convert tags string to array for each job before setting state
        const jobsWithParsedTags = data.map((job) => {
          let parsedTags = [];

          if (Array.isArray(job.tags)) {
            parsedTags = job.tags;
          } else if (typeof job.tags === "string") {
            try {
              parsedTags = JSON.parse(job.tags);
            } catch (e) {
              console.warn("Failed to parse tags for job:", job.id, job.tags);
              parsedTags = [];
            }
          }

          return {
            ...job,
            tags: parsedTags,
          };
        });
        // Update state with jobs that have parsed tags

        setJobs(jobsWithParsedTags);
        console.log(jobsWithParsedTags); // Log updated jobs with parsed tags
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  return (
    <>
      <Header />
      <HeroSection />
      {jobs.map((job) => (
        <Card key={job.id} job={job} />
      ))}
      <ViewAllJobs />
      <Footer />
    </>
  );
}

export default HomePage;
