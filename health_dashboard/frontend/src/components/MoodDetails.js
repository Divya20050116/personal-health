import React from "react";
import { useLocation } from "react-router-dom";
import Mood from "./Mood";
import BackButton from "./BackButton";

function MoodDetails() {
  const location = useLocation();
  const { userData } = location.state || {};

  if (!userData) return <p>No user data found. Please go back.</p>;

  return (
    <div className="dashboard-container">
      <h1
      style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>😊 Mood Details</h1>
      <BackButton />
      <Mood userData={userData} />
    </div>
  );
}

export default MoodDetails;
