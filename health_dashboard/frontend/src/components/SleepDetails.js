import React from "react";
import { useLocation } from "react-router-dom";
import Sleep from "./Sleep";
import BackButton from "./BackButton"; // you already created this

function SleepDetails() {
  const location = useLocation();
  const { userData } = location.state || {};

  if (!userData) return <p>No user data found. Please go back.</p>;

  return (
    <div className="dashboard-container">
      <h1 style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>😴 Sleep Details</h1>
      <BackButton />
      <Sleep userData={userData} />
    </div>
  );
}

export default SleepDetails;
