import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");        // user email
  const [password, setPassword] = useState("");  // user password
  const [message, setMessage] = useState("");    // error or info message
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage("Please enter both email and password.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login_user/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("Login success:", data);

        // Save user_id in localStorage
        localStorage.setItem("user_id", data.user_id);
        localStorage.setItem("user_email", email);

        // Navigate to dashboard directly
        navigate("/dashboard");
      } else {
        setMessage(data.error || "Login failed. Check your credentials.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setMessage("Server not responding. Please try again later.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "110px auto", textAlign: "center", color:"#d3b0d3" }}>
      <h2>Login</h2>

      {message && <p style={{ color: "pink" }}>{message}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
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
        placeholder="Password"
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
  onBlur={(e) => (e.target.style.border = "2px solid #ba5695ff")}
      />

      <button onClick={handleLogin} className="login-btn">
  Login
</button>


      <div className="auth-links">
  <p>
    Don’t have an account? 
    <p>
    <Link to="/register">Register</Link></p>
  </p>
  <p>
    <Link to="/forgot-password">Forgot Password?</Link>
  </p>
</div>

    </div>
  );
}

export default LoginPage;
