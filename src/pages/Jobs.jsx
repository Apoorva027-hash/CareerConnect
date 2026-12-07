
import React, { useState } from "react";
import { Link } from "react-router-dom";
import jobs from "../data/jobs";

function Jobs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [savedJobs, setSavedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("savedJobs") || "[]");
  });

  // Save or remove a job
  const toggleSave = (job) => {
    let updatedJobs;

    const alreadySaved = savedJobs.some(
      (saved) => saved.id === job.id
    );

    if (alreadySaved) {
      updatedJobs = savedJobs.filter(
        (saved) => saved.id !== job.id
      );
    } else {
      updatedJobs = [...savedJobs, job];
    }

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  // Apply for a job
  const applyForJob = (job) => {
    const applications = JSON.parse(
      localStorage.getItem("applications") || "[]"
    );

    const alreadyApplied = applications.some(
      (app) => app.id === job.id
    );

    if (alreadyApplied) {
      alert("You have already applied for this job!");
      return;
    }

    const newApplication = {
      id: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      status: "Pending"
    };

    applications.push(newApplication);

    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );

    alert("Application submitted successfully!");
  };

  // Get newly posted jobs
  const postedJobs = JSON.parse(
    localStorage.getItem("postedJobs") || "[]"
  );

  // Combine sample jobs and posted jobs
  const allJobs = [...jobs, ...postedJobs];

  // Search and filter jobs
  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || job.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="jobs-page">
      <h1>Explore Jobs</h1>
      <p>Find job opportunities that match your skills.</p>

      <input
        type="text"
        className="job-search"
        placeholder="Search by job title or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Development">Development</option>
        <option value="Design">Design</option>
        <option value="Marketing">Marketing</option>
      </select>

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => {
            const isSaved = savedJobs.some(
              (saved) => saved.id === job.id
            );

            return (
              <div className="job-card" key={job.id}>
                <div className="job-info">
                  <h2>{job.title}</h2>
                  <p><strong>Company:</strong> {job.company}</p>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Type:</strong> {job.type}</p>
                  <p><strong>Salary:</strong> {job.salary}</p>

                  <span className="job-category">
                    {job.category}
                  </span>
                </div>

                <button
                  className="save-btn"
                  onClick={() => toggleSave(job)}
                >
                  {isSaved ? "Saved" : "Save Job"}
                </button>

                <button
                  className="apply-btn"
                  onClick={() => applyForJob(job)}
                >
                  Apply Now
                </button>

                <Link to={`/jobs/${job.id}`}>
                  <button className="details-btn">
                    View Details
                  </button>
                </Link>
              </div>
            );
          })
        ) : (
          <p className="no-jobs">No jobs found.</p>
        )}
      </div>
    </div>
  );
}

export default Jobs;
