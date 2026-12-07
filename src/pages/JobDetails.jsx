
import React from "react";
import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {
  const { id } = useParams();

  const postedJobs = JSON.parse(
    localStorage.getItem("postedJobs") || "[]"
  );

  const allJobs = [...jobs, ...postedJobs];

  const job = allJobs.find(
    (item) => item.id === Number(id)
  );

  if (!job) {
    return (
      <div className="job-details">
        <h2>Job not found!</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="job-details">
      <h1>{job.title}</h1>

      <div className="details-card">
        <h2>{job.company}</h2>

        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Job Type:</strong> {job.type}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
        <p><strong>Category:</strong> {job.category}</p>

        <h3>Job Description</h3>
        <p>
          We are looking for a motivated candidate with
          relevant skills and an interest in professional
          growth. The selected candidate will work with
          our team on assigned projects.
        </p>

        <Link to="/jobs">
          <button>Back to Jobs</button>
        </Link>
      </div>
    </div>
  );
}

export default JobDetails;
