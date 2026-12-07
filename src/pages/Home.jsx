
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">

        <h1>
          Find Your Dream Career
          <br />
          With CareerConnect
        </h1>

        <p>
          Discover jobs and internships that match
          your skills and career goals.
        </p>

        <div className="hero-buttons">
          <Link to="/jobs">
            <button>Explore Jobs</button>
          </Link>

          <Link to="/internships">
            <button>Find Internships</button>
          </Link>
        </div>

      </section>
    </div>
  );
}

export default Home;
