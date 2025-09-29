// src/components/BackButton.js
import React from "react";
import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
  onClick={() => navigate(-1)}
  style={{
    padding: "10px 20px",
    border: "2px solid #9344a4ff",
    background: "transparent",
    color: "#9344a4ff",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.background = "#560768ff";
    e.target.style.color = "#fff";
  }}
  onMouseLeave={(e) => {
    e.target.style.background = "transparent";
    e.target.style.color = "#9344a4ff";
  }}
>
  ← Back to Dashboard
</button>

  );
}

export default BackButton;
