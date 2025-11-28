import React from "react";

export default function Notifications() {
  const notifications = [
    "DBMS assignment 1 due tomorrow.",
    "Operating Systems lab postponed to Friday.",
    "Java Programming quiz results released.",
    "Frontend Frameworks project guidelines uploaded."
  ];

  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
