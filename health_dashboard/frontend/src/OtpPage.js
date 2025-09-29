import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const OtpPage = () => {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Get contact passed from RegisterPage
  const contact = location.state?.contact;

  const handleVerifyOtp = async () => {
    if (!contact) {
      alert("Contact not found. Please register again.");
      navigate("/");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/verify-otp/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: contact, // matches backend identifier
          otp_code: otp        // matches backend OTP field
        }),
      });

      const data = await res.json();

      if (res.status === 200) {
        
        localStorage.setItem("email", contact);
        navigate("/weightpage");
      } else {
        alert(data.error || "Failed to verify OTP");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to verify OTP. Check backend server.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "110px auto", textAlign: "center", color:"#d3b0d3" }}>
      <h2>Enter OTP for {contact}</h2>
      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Enter OTP"
        style={{ width: "100%", padding: "10px", marginBottom: "10px",border: "2px solid #ba5695ff",borderRadius: "6px",
    outline: "none",
    color: "#ba5695ff", }}
      />
      <button onClick={handleVerifyOtp} style={{ padding: "10px 20px", backgroundColor: "#84236a", color: "#fff", border: "none", cursor: "pointer" ,borderRadius:"4px"}}>
        Verify OTP
      </button>
    </div>
  );
};

export default OtpPage;
