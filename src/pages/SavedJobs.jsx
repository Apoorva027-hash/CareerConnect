
import React, { useState } from "react";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("savedJobs")) || [];
  });

  const removeJob = (id) => {
    const updatedJobs = savedJobs.filter(
      (job) => job.id !== id
    );

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  return (
    <div className="jobs-page">
      <h1>My Saved Jobs</h1>
      <p>Jobs you have bookmarked for later.</p>

      <div className="job-list">
        {savedJobs.length > 0 ? (
          savedJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h2>{job.title}</h2>
              <h4>{job.company}</h4>

              <div className="job-info">
                <span>📍 {job.location}</span>
                <span>💼 {job.type}</span>
                <span>💰 {job.salary}</span>
              </div>

              <button
                className="save-btn"
                onClick={() => removeJob(job.id)}
              >
                Remove Saved Job
              </button>
            </div>
          ))
        ) : (
          <p>No saved jobs yet. Explore jobs to bookmark them!</p>
        )}
      </div>
    </div>
  );
}

export default SavedJobs;
