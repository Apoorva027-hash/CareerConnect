
import React, { useState } from "react";

function Dashboard() {
  const [profile, setProfile] = useState(() => {
    return JSON.parse(localStorage.getItem("studentProfile")) || {
      name: "Student",
      email: "student@example.com",
      role: "Student"
    };
  });

  const [resume, setResume] = useState(() => {
    return JSON.parse(localStorage.getItem("studentResume") || "null");
  });

  const savedJobs = JSON.parse(
    localStorage.getItem("savedJobs") || "[]"
  );

  const applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
  );

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "studentProfile",
      JSON.stringify(profile)
    );

    alert("Profile updated successfully!");
  };

  // Upload Resume
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("Please upload a resume smaller than 1 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const resumeData = {
        name: file.name,
        data: reader.result
      };

      localStorage.setItem(
        "studentResume",
        JSON.stringify(resumeData)
      );

      setResume(resumeData);
      alert("Resume uploaded successfully!");
    };

    reader.onerror = () => {
      alert("Unable to read the selected file.");
    };

    reader.readAsDataURL(file);
  };

  const removeResume = () => {
    localStorage.removeItem("studentResume");
    setResume(null);
  };

  return (
    <div className="dashboard">
      <h1>Student Dashboard</h1>
      <p>Welcome to your CareerConnect dashboard.</p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{savedJobs.length}</h2>
          <p>Saved Jobs</p>
        </div>

        <div className="stat-card">
          <h2>{applications.length}</h2>
          <p>Applications</p>
        </div>
      </div>

      <div className="profile-card">
        <h2>My Profile</h2>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            required
          />

          <label>Role</label>
          <input
            type="text"
            name="role"
            value={profile.role}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Profile</button>
        </form>
      </div>

      <div className="profile-card resume-card">
        <h2>My Resume</h2>

        <p>Upload your resume in PDF, DOC, or DOCX format.</p>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleResumeUpload}
        />

        {resume && (
          <div className="resume-info">
            <p>Uploaded Resume: {resume.name}</p>

            <a
              href={resume.data}
              download={resume.name}
              className="resume-download"
            >
              Download Resume
            </a>

            <button
              type="button"
              onClick={removeResume}
            >
              Remove Resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
