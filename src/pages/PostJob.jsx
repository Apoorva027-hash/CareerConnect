
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    salary: "",
    category: "Development"
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const postedJobs = JSON.parse(
      localStorage.getItem("postedJobs") || "[]"
    );

    const newJob = {
      ...job,
      id: Date.now()
    };

    postedJobs.push(newJob);

    localStorage.setItem(
      "postedJobs",
      JSON.stringify(postedJobs)
    );

    alert("Job posted successfully!");

    navigate("/jobs");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Post a Job</h1>
        <p>Enter the details of your job vacancy.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={job.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={job.company}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Job Location"
            value={job.location}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="salary"
            placeholder="Salary (e.g. ₹3–5 LPA)"
            value={job.salary}
            onChange={handleChange}
            required
          />

          <select
            name="type"
            value={job.type}
            onChange={handleChange}
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Remote</option>
            <option>Internship</option>
          </select>

          <select
            name="category"
            value={job.category}
            onChange={handleChange}
          >
            <option>Development</option>
            <option>Design</option>
            <option>Marketing</option>
          </select>

          <button type="submit">Publish Job</button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
