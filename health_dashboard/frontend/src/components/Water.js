import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";

const waterRecommendations = {
  Diabetes: "2.5-3 L/day; avoid sugary drinks",
  Heart: "2-3 L/day; stay hydrated for circulation",
  Hypertension: "2-2.5 L/day; avoid excess sodium",
  None: "2-3 L/day"
};

const dailyGoals = {
  Diabetes: 2700,
  Heart: 2500,
  Hypertension: 2000,
  None: 2500
};

const badges = [
  "No water logged 💧", "Keep Drinking 💦", "Almost there 🌊", "Goal Achieved ✅",
  "Hydration matters 🥤", "Stay refreshed 🌿", "Water is life 🌊", "Cheers to hydration 🥂",
  "Hydration hero 🦸‍♂️", "Daily sip goal 🎯", "Water warrior 🛡️", "Flow with H2O 🌊",
  "Hydrate today 🗓️", "Hydration success 🏅", "Stay motivated 💯", "Hydrate and shine ✨",
  "Sip Happens 😎", "You Can’t Stop the H2O Flow 🌊", "Liquid Assets 💰", "Drink Like a Fish 🐟",
  "H2O Hoarder 💧", "Aqua Addict 💦", "Moisture Maven 🌿", "Thirst Buster 💪",
  "Splash Master 🌊", "Gulp Guru 🥤", "Sippin’ Superstar ⭐", "Hydrate or Diedrate ⚡",
  "Water You Waiting For? ⏳", "Flow Pro 🌊", "Hydro Hero 🦸‍♀️", "Drink Dream Team 💭",
  "Quench Quest 🏹", "Aqua Explorer 🧭", "Sip Sensei 🥋", "Liquid Legend 🥛",
  "Hydration Nation 🌎", "Refresh Rebel ✨", "Water Wizard 🪄", "Hydrate Hustler 💼",
  "Stream Supreme 🌊", "Sipsational 💫", "Moisture Monster 👾", "Drink Dynamo ⚡",
  "Hydro Champion 🏆", "Aqua Adventurer 🌊", "Splash Squad 💦", "Liquid Lover 💙",
  "Sip Savant 🧠", "Drink Detective 🕵️‍♂️", "Flow Fanatic 🌊", "Ultimate Hydrator 💧"
];


const groupByTimeframe = (data, frame) => {
  const grouped = {};
  data.forEach(entry => {
    const d = new Date(entry.date);
    let key;
    if (frame === "daily") key = d.toDateString();
    else if (frame === "weekly") {
      const start = new Date(d);
      start.setDate(d.getDate() - d.getDay());
      key = `Week of ${start.toDateString()}`;
    } else if (frame === "monthly") {
      key = `${d.toLocaleString("default", { month: "long" })} ${d.getFullYear()}`;
    }

    if (!grouped[key]) grouped[key] = { date: key, duration_hours: 0 };
    grouped[key].duration_hours += entry.duration_minutes / 60;
  });
  return Object.values(grouped);
};

const getRandomBadge = () => badges[Math.floor(Math.random() * badges.length)];

const getColorByAmount = (amount, goal) => {
  if (amount < goal / 2) return "#a00966ff";   // Red <50%
  if (amount < goal) return "#5b062fff";       // Orange 50%-99%
  return "#db92bfff";                          // Green ≥ goal
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#1e1e2f",
        color: "#fff",
        border: "1px solid #444",
        padding: "10px",
        borderRadius: "8px",
        minWidth: "120px"
      }}>
        <p style={{ margin: 0, fontWeight: "bold" }}>{label}</p>
        <p style={{ margin: "4px 0" }}>Intake: {payload[0].value} ml</p>
      </div>
    );
  }
  return null;
};

function Water({ userData }) {
  const [waterIntake, setWaterIntake] = useState("");
  const [waterHistory, setWaterHistory] = useState([]);
  const [editingWater, setEditingWater] = useState(null);
  const [timeframe, setTimeframe] = useState("daily");
  const [showHistory, setShowHistory] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const API_BASE = "http://127.0.0.1:8000/api";
  const email = localStorage.getItem("user_email"); // ✅ Always logged-in user
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const selectOption = (value) => {
    setTimeframe(value);
    setDropdownOpen(false);
  };

  // Fetch history
  useEffect(() => {
    if (!email) return;
    const fetchWaterHistory = async () => {
      try {
        const res = await axios.get(`${API_BASE}/water/?user_email=${email}`);
        setWaterHistory(res.data);
      } catch (err) {
        console.error("Failed to fetch water history:", err);
        setWaterHistory([]);
      }
    };
    fetchWaterHistory();
  }, [email]);

  // Add intake
  const handleAddWater = async () => {
    if (!waterIntake || !email) return;
    const payload = {
      user_email: email,
      date: new Date().toISOString().split("T")[0],
      amount_ml: parseInt(waterIntake)
    };
    try {
      const res = await axios.post(`${API_BASE}/water/`, payload);
      setWaterHistory((prev) => [res.data, ...prev]);
      setWaterIntake("");
    } catch (err) {
      console.error("Failed to add water:", err);
    }
  };

  // Update intake
  const handleUpdateWater = async () => {
    if (!editingWater) return;

    const payload = {
      user_email: email,
      date: editingWater.date
        ? editingWater.date.split("T")[0]
        : new Date().toISOString().split("T")[0],
      amount_ml: parseInt(editingWater.amount_ml)
    };

    try {
      const waterId = editingWater.id || editingWater._id;
      const res = await axios.put(`${API_BASE}/water/${waterId}/`, payload);

      setWaterHistory(prev =>
        prev.map(w =>
          (w.id || w._id) === waterId ? res.data : w
        )
      );
      setEditingWater(null);
    } catch (err) {
      console.error("❌ Failed to update water:", err.response?.data || err.message);
      alert("❌ Update failed. Check console for details.");
    }
  };

  // Delete intake
  const handleDeleteWater = async (id) => {
    try {
      await axios.delete(`${API_BASE}/water/${id}/`);
      setWaterHistory(prev => prev.filter(w => (w.id || w._id) !== id));
    } catch (err) {
      console.error("Failed to delete water:", err);
    }
  };

  // Reports
  const today = new Date().toDateString();
  const todayReport = waterHistory
    .filter(w => new Date(w.date).toDateString() === today)
    .reduce((total, w) => total + w.amount_ml, 0);

  const thisWeekStart = new Date();
  thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
  const weeklyReport = waterHistory
    .filter(w => new Date(w.date) >= thisWeekStart)
    .reduce((total, w) => total + w.amount_ml, 0);

  // Group by date for history list
  const waterByDate = {};
  waterHistory.forEach(w => {
    const date = new Date(w.date).toDateString();
    if (!waterByDate[date]) waterByDate[date] = [];
    waterByDate[date].push(w);
  });

  const goal = dailyGoals[userData.medicalCondition || "None"];

  return (
    <div className="dashboard-card">
      <h2>Water Tracker</h2>
      <p>
        <strong>Recommendation for {userData.medicalCondition}:</strong>{" "}
        {waterRecommendations[userData.medicalCondition || "None"]}
      </p>

      {/* Add Intake */}
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Amount (ml)"
          value={waterIntake}
          onChange={e => setWaterIntake(e.target.value)}
          className="custom-input"
          style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fbf0f0ff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginRight: "10px" 
         
      }}

        />
        <button onClick={handleAddWater}
        style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginLeft: "10px"
         
      }}>Add Water</button>
      </div>

      {/* Edit Intake */}
      {editingWater && (
        
        <div className="edit-section">
          <h4
    style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>Edit Mood</h4>
  <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
          <input
            type="number"
            value={editingWater.amount_ml}
            onChange={e => setEditingWater(prev => ({ ...prev, amount_ml: e.target.value }))}
            style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginLeft: "120px" 
         
      }}
          />
          <input
            type="date"
            value={editingWater.date?.split("T")[0] || ""}
            onChange={e => setEditingWater(prev => ({ ...prev, date: e.target.value }))}
            style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginRight: "60px"
        
       
         
      }}
          /></div>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button onClick={handleUpdateWater}
          style={{
        backgroundColor: "#991097ff", // red
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",padding: "6px 14px",
        marginLeft: "230px"  
          
      }}>Save</button>
          <button onClick={() => setEditingWater(null)}
            style={{
        backgroundColor: "#c40f64ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 14px",
        borderRadius: "5px",
        marginRight: "140px"
         
      }}>Cancel</button>
        </div></div>
      )}

      {/* Badge */}
      <div className="badge-section">
        <h3>{getRandomBadge()}</h3>
      </div>

      {/* Toggle History */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={() => setShowHistory(prev => !prev)}
          style={{
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: showHistory ? "#ab1269ff" : "#bc457dff", // red if showing, blue if hidden
    color: "white",
    fontWeight: "bold",
    transition: "background-color 0.3s"
  }}>
          {showHistory ? "Hide Water History" : "Show Water History"}
        </button>
      </div>

      {/* History List */}
      {showHistory && (
        <div style={{ marginTop: "20px" }}>
          <h4>Water Intake History</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {Object.keys(waterByDate)
              .sort((a, b) => new Date(b) - new Date(a))
              .map(date => waterByDate[date].map(w => (
                <li key={w.id || w._id} style={{
                  display: "flex", justifyContent: "space-between",
                  marginBottom: "8px", minWidth: "600px"
                }}>
                  <span style={{ width: "200px" }}>{date}</span>
                  <span style={{ width: "200px" }}>{w.amount_ml} ml</span>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => setEditingWater({ ...w })}
                      style={{ background: "#991097ff", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer" }}>
                      Edit
                    </button>
                    <button onClick={() => handleDeleteWater(w.id || w._id)}
                      style={{ background: "#c40f64ff", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer" }}>
                      Delete
                    </button>
                  </div>
                </li>
              )))}
          </ul>
        </div>
      )}

      {/* Graph */}
      <div style={{ marginTop: "20px" }}>
        <h4
        style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>Water Intake Trend</h4>
  <div className="center-wrapper">
  

  <div className="custom-dropdown" style={{ width: "150px" }}>
    <div className="selected" onClick={toggleDropdown}>
      {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
    </div>
    {dropdownOpen && (
      <ul className="options">
        {["daily", "weekly", "monthly"].map((frame) => (
          <li key={frame} onClick={() => selectOption(frame)}>
            {frame.charAt(0).toUpperCase() + frame.slice(1)}
          </li>
        ))}
      </ul>
    )}
  </div>
</div>
        <ResponsiveContainer width="100%" height={300}>
          {(() => {
  const aggregatedData = {};

  waterHistory.forEach(w => {
    const d = new Date(w.date);
    let key;

    if (timeframe === "daily") {
      key = d.toDateString();
    } else if (timeframe === "weekly") {
      const start = new Date(d);
      start.setDate(d.getDate() - d.getDay()); // beginning of the week (Sunday)
      key = `Week of ${start.toDateString()}`;
    } else if (timeframe === "monthly") {
      key = `${d.toLocaleString("default", { month: "long" })} ${d.getFullYear()}`;
    }

    if (!aggregatedData[key]) aggregatedData[key] = { date: key, total: 0 };
    aggregatedData[key].total += w.amount_ml;
  });

  const sortedData = Object.values(aggregatedData);

  return (
    <BarChart data={sortedData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip content={<CustomTooltip />} />
      <Bar dataKey="total" radius={[8, 8, 0, 0]}>
        {sortedData.map((entry, index) => (
          <Cell key={index} fill={getColorByAmount(entry.total, goal)} />
        ))}
      </Bar>
    </BarChart>
  );
})()}

        </ResponsiveContainer>
      </div>

      {/* Reports */}
      <div className="report-section" style={{ marginTop: "10px" }}>
        <p>Today: {todayReport} ml</p>
        <p>This Week: {weeklyReport} ml</p>
      </div>
    </div>
  );
}

export default Water;
