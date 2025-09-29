import React, { useState } from "react";

function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const sendOtp = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/forgot-password/send-otp/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("OTP sent to email.");
      setStep(2);
    } else {
      setMessage(data.error || "Failed to send OTP.");
    }
  };

  const resetPassword = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/forgot-password/reset/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp_code: otp, new_password: newPassword }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("Password reset successful! You can login now.");
      setStep(3);
    } else {
      setMessage(data.error || "Failed to reset password.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center",color:"#d3b0d3" }}>
      <h2>Forgot Password</h2>
      {message && <p>{message}</p>}

      {step === 1 && (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          <button onClick={sendOtp}
          
        style={{ padding: "10px 20px", backgroundColor: "#84236a", color: "#fff", border: "none", cursor: "pointer" ,borderRadius:"4px"}}>Send OTP</button>
        </div>
        </>
      )}
      

      {step === 2 && (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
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
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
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
          <button onClick={resetPassword}
          style={{ padding: "10px 20px", backgroundColor: "#84236a", color: "#fff", border: "none", cursor: "pointer" ,borderRadius:"4px"}}>Reset Password</button>
          </div>
        </>
      )}

      {step === 3 && (
        <button onClick={() => (window.location.href = "/login")}
        style={{ padding: "10px 20px", backgroundColor: "#84236a", color: "#fff", border: "none", cursor: "pointer" ,borderRadius:"4px"}}>Go to Login</button>
      )}
      
    </div>
    
  );
}

export default ForgotPasswordPage;
