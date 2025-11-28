import React from "react";
import "./dashboard.css";
import { Link } from "react-router-dom";


export default function StudentDashboard() {
  return (
    <div className="container">
      <div className="sidebar">
        <h2>Dashboard</h2>
        <ul>
         <li><Link to="/courses">Courses</Link></li>
  <li><Link to="/marks">Marks</Link></li>
  <li><Link to="/notifications">Notifications</Link></li>
        </ul>
      </div>

      <div className="main">
        <h1>Student Dashboard</h1>

        <div className="card-grid">
          <div className="card">
            <h3>Courses</h3>
            <p>View your available courses.</p>
          </div>

          <div className="card">
            <h3>Marks</h3>
            <p>Check your exam scores.</p>
          </div>

          <div className="card">
            <h3>Notifications</h3>
            <p>See latest updates.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
