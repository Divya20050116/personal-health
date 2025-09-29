// src/components/ProgressCard.js
import React from "react";
import "./ProgressCard.css";

function ProgressCard({ title, value, color, onChange, onClick }) {
  return (
    <div className="progress-card" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="progress-circle" style={{ borderColor: color }}>
        <span style={{ color: color }}>{value}%</span>
      </div>
      <p>{title}</p>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}


export default ProgressCard;
