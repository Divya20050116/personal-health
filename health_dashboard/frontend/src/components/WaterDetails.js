import React from "react";
import { useLocation} from "react-router-dom";
import Water from "./Water";
import BackButton from "./BackButton";

function WaterDetails() {
  const location = useLocation();
  const { userData } = location.state || {};

  if (!userData) return <p>No user data found. Please go back.</p>;

  return (
    <div className="dashboard-container">
      <h1 style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>💧 Water Details</h1>
      <BackButton to="/dashboard" label="← Back to Dashboard" />
      <Water userData={userData} />
    </div>
  );
}

export default WaterDetails;
