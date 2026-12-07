
import React from "react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Create Account</h1>
        <p>Join CareerConnect today</p>

        <form>
          <input
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Create Password"
            required
          />

          <select required defaultValue="">
            <option value="" disabled>Select Role</option>
            <option value="student">Student</option>
            <option value="jobseeker">Job Seeker</option>
          </select>

          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
