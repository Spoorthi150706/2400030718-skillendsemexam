import React from "react";

export default function Marks() {
  const marks = [
    { subject: "DBMS", score: 90 },
    { subject: "Operating Systems", score: 85 },
    { subject: "Java Programming", score: 92 },
    { subject: "Frontend Frameworks", score: 88 },
  ];

  return (
    <div>
      <h2>Marks</h2>
      <ul>
        {marks.map((item, index) => (
          <li key={index}>
            {item.subject}: {item.score}%
          </li>
        ))}
      </ul>
    </div>
  );
}
