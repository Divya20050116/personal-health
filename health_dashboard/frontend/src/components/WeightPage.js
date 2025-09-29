import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function WeightPage() {
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [medicalCondition, setMedicalCondition] = useState("");
  const [color, setColor] = useState("");

  const navigate = useNavigate();

  const medicalOptions = ["Diabetes", "Hypertension", "Heart Disease", "None"];

  const handleMedicalChange = (option) => setMedicalCondition(option);

  const handleSubmit = async () => {
    if (!weight || !age || !gender || !medicalCondition) {
      alert("Please fill all fields");
      
      return;
    }

    const email = localStorage.getItem("email");
    if (!email) {
      alert("Email not found! Please register or login again.");
      navigate("/register");
      return;
    }

    const payload = { email, weight, age, gender, medicalCondition };

    try {
      const res = await fetch("http://127.0.0.1:8000/api/save-health-data/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      console.log("Response:", data);

      if (res.ok) {
        alert("Health data saved successfully!");
        navigate("/login");
      } else {
        alert(data.error || "Failed to save health data");
      }
    } catch (err) {
      console.error("Network/Server error:", err);
      alert("Something went wrong while saving health data.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        backgroundColor: "#4B004B", // purple background
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "30px" ,color:"#d3b0d3",}}>
        Enter Your Details
      </h2>

      {/* Weight */}
      <div style={{ marginBottom: "20px", width: "300px" ,color:"#d3b0d3"}}>
        <label style={{ display: "block", marginBottom: "8px" }}>Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            backgroundColor:"#9f0e71ff"
          }}
        />
      </div>

      {/* Age */}
      <div style={{ marginBottom: "20px", width: "300px",color:"#d3b0d3" }}>
        <label style={{ display: "block", marginBottom: "8px", }}>Age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            backgroundColor:"#9f0e71ff"
          }}
        />
      </div>

      {/* Gender */}
      <div style={{ marginBottom: "20px", width: "300px" }}>
        <label style={{ display: "block", marginBottom: "8px" ,color:"#d3b0d3"}}>Gender</label>
        <select 
        
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            color:"#d3b0d3",
            backgroundColor:"#9f0e71ff"
          }}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Medical Condition */}
      <div style={{ marginBottom: "30px", width: "300px" }}>
        <label style={{ display: "block", marginBottom: "10px" ,color:"#d3b0d3"}}>
          Medical Condition
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px",color:"#9f0e71ff" }}>
          {medicalOptions.map((option) => (
            <label key={option} style={{ display: "flex", alignItems: "center" }}>
              <input
                type="radio" 
                name="medical"
                value={option}
                checked={medicalCondition === option}
                onChange={() => handleMedicalChange(option)}
                
                
              />
              <span style={{ marginLeft: "5px", }}>{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        style={{
          backgroundColor: "#84236a",
          color: "white",
          padding: "10px",
          width: "300px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Continue
      </button>
    </div>
  );
}

export default WeightPage;
