
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Career<span>Connect</span>
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>

        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => toggleDropdown("jobs")}
          >
            Explore Jobs ▾
          </button>

          {activeDropdown === "jobs" && (
            <div className="dropdown-menu">
              <Link to="/jobs" onClick={() => setActiveDropdown(null)}>
                Find Jobs
              </Link>
              <Link to="/internships" onClick={() => setActiveDropdown(null)}>
                Internships
              </Link>
            </div>
          )}
        </div>

        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => toggleDropdown("student")}
          >
            Student ▾
          </button>

          {activeDropdown === "student" && (
            <div className="dropdown-menu">
              <Link to="/dashboard" onClick={() => setActiveDropdown(null)}>
                Dashboard
              </Link>
              <Link to="/saved-jobs" onClick={() => setActiveDropdown(null)}>
                Saved Jobs
              </Link>
              <Link to="/applications" onClick={() => setActiveDropdown(null)}>
                My Applications
              </Link>
            </div>
          )}
        </div>

        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => toggleDropdown("recruiter")}
          >
            Recruiter ▾
          </button>

          {activeDropdown === "recruiter" && (
            <div className="dropdown-menu">
              <Link to="/recruiter-dashboard" onClick={() => setActiveDropdown(null)}>
                Recruiter Dashboard
              </Link>
              <Link to="/post-job" onClick={() => setActiveDropdown(null)}>
                Post a Job
              </Link>
            </div>
          )}
        </div>

        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/register" className="register-btn">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
