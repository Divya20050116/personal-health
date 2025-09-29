import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Meal from "./Meal";          // ✅ Corrected import (uppercase)
import BackButton from "./BackButton";

function MealDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const { userData } = location.state || {};

  return (
    <div className="dashboard-container">
      <h2
      style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>Meal Details</h2>
      
      {/* ✅ Back button works */}
      <BackButton  onClick={() => navigate(-1)} 
      className="back-button" />
    
      {/* ✅ Render Meal component */}
      {userData ? (
        <Meal userData={userData} />
      ) : (
        <p>No user data available.</p>
      )}
    </div>
  );
}

export default MealDetails;
