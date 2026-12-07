
import React, { useState } from "react";
import internships from "../data/internships";

function Internships() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredInternships = internships.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="internship-page">

      <h1>Explore Internships</h1>
      <p>Gain experience and develop your professional skills.</p>

      <div className="internship-search">
        <input
          type="text"
          placeholder="Search internship or company..."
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
      </div>

      <div className="internship-list">

        {filteredInternships.length > 0 ? (
          filteredInternships.map((item) => (
            <div className="internship-card" key={item.id}>

              <h2>{item.title}</h2>
              <h4>{item.company}</h4>

              <div className="internship-info">
                <span>📍 {item.location}</span>
                <span>⏳ {item.duration}</span>
                <span>💰 {item.stipend}</span>
                <span>💼 {item.mode}</span>
              </div>

              <span className="internship-category">
                {item.category}
              </span>

            </div>
          ))
        ) : (
          <p className="no-internships">
            No internships found.
          </p>
        )}

      </div>

    </div>
  );
}

export default Internships;
