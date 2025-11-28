import React from "react";

export default function Courses() {
  const courses = [
    "DBMS",
    "Operating Systems",
    "Java Programming",
    "Frontend Frameworks"
  ];

  return (
    <div>
      <h2>Courses</h2>
      <ul>
        {courses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ul>
    </div>
  );
}
