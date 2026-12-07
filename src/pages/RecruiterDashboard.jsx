
import React from "react";
import jobs from "../data/jobs";

function RecruiterDashboard() {
  const applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
  );

  const accepted = applications.filter(
    (app) => app.status === "Accepted"
  ).length;

  const pending = applications.filter(
    (app) => app.status === "Pending"
  ).length;

  return (
    <div className="dashboard">
      <h1>Recruiter Dashboard</h1>
      <p>Manage your job listings and applications.</p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{jobs.length}</h2>
          <p>Total Jobs</p>
        </div>

        <div className="stat-card">
          <h2>{applications.length}</h2>
          <p>Total Applications</p>
        </div>

        <div className="stat-card">
          <h2>{pending}</h2>
          <p>Pending Applications</p>
        </div>

        <div className="stat-card">
          <h2>{accepted}</h2>
          <p>Accepted Applications</p>
        </div>
      </div>

      <h2>Recent Applications</h2>

      {applications.length === 0 ? (
        <p>No applications received yet.</p>
      ) : (
        <div className="job-list">
          {applications.map((app) => (
            <div className="job-card" key={app.id}>
              <h3>{app.title}</h3>
              <p>Company: {app.company}</p>
              <p>Location: {app.location}</p>
              <p>Status: {app.status}</p>
            </div>
          ))}
        </div>
      )}

      <h2>Available Job Listings</h2>

      <div className="job-list">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <p>{job.salary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecruiterDashboard;
