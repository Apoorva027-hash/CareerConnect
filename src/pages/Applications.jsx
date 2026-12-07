
import React, { useState } from "react";

function Applications() {
  const [applications, setApplications] = useState(() => {
    return JSON.parse(
      localStorage.getItem("applications") || "[]"
    );
  });

  const updateStatus = (id, newStatus) => {
    const updatedApplications = applications.map((app) =>
      app.id === id ? { ...app, status: newStatus } : app
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      "applications",
      JSON.stringify(updatedApplications)
    );
  };

  const removeApplication = (id) => {
    const updatedApplications = applications.filter(
      (app) => app.id !== id
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      "applications",
      JSON.stringify(updatedApplications)
    );
  };

  return (
    <div className="page">
      <h1>My Applications</h1>
      <p>Track and manage your job applications.</p>

      {applications.length === 0 ? (
        <p>You haven't applied for any jobs yet.</p>
      ) : (
        <div className="job-list">
          {applications.map((app) => (
            <div className="job-card" key={app.id}>
              <h2>{app.title}</h2>
              <p>Company: {app.company}</p>
              <p>Location: {app.location}</p>

              <p>
                Status: <strong>{app.status}</strong>
              </p>

              <label>Update Status:</label>

              <select
                value={app.status}
                onChange={(e) =>
                  updateStatus(app.id, e.target.value)
                }
              >
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button
                className="apply-btn"
                onClick={() => removeApplication(app.id)}
              >
                Remove Application
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;
