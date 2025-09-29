import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const [contact, setContact] = useState(""); 
  const [password, setPassword] = useState(""); 
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {
    if (!contact || !password) {
      setMessage("Please enter email and password");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/send-otp/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: contact, password }), // send email + password
      });

      const data = await res.json();
      console.log("OTP Response:", data);

      if (res.ok) {
  localStorage.setItem("email", contact); // ✅ store email
  setMessage("OTP sent successfully!");
  navigate("/verify-otp", { state: { contact, password } });
}
else {
        setMessage(data.error || "Failed to send OTP. Check backend server.");
      }
    } catch (err) {
      setMessage("Failed to send OTP. Check backend server.");
      console.error("Send OTP Error:", err);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "110px auto", textAlign: "center", color:"#d3b0d3" }}>
      <h2>Register</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      <input
        type="email"
        placeholder="Enter email ID"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        className="input-box"
        style={{
    border: "2px solid #ba5695ff",   // Border color (blue)
    padding: "10px",
    borderRadius: "6px",
    outline: "none",
    color: "#ba5695ff",
  }}
  onFocus={(e) => (e.target.style.border = "2px solid #ba5695ff")} // Darker border on focus
  onBlur={(e) => (e.target.style.border = "2px solid #ba5695ff")} // Reset border on blur
  
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input-box"
        style={{
    border: "2px solid #ba5695ff",   // Border color (blue)
    padding: "10px",
    borderRadius: "6px",
    outline: "none",
    color: "#ba5695ff",
  }}
  onFocus={(e) => (e.target.style.border = "2px solid #ba5695ff")} // Darker border on focus
  onBlur={(e) => (e.target.style.border = "2px solid #ba5695ff")} // Reset border on blur
  
      />

      <button
        onClick={sendOtp}
        style={{ padding: "10px 20px", backgroundColor: "#84236a", color: "#fff", border: "none", cursor: "pointer" ,borderRadius:"4px"}}
      >
        Send OTP
      </button>
    </div>
  );
}

export default RegisterPage;
