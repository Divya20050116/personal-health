import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";

function formatLocalDate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const sleepRecommendations = {
  Diabetes: "7-8 hours; avoid late-night snacks",
  Heart: "7-8 hours; maintain regular bedtime",
  Hypertension: "6-7 hours; reduce stress before sleep",
  None: "7-9 hours; maintain healthy sleep hygiene"
};

const badges = [
  "No sleep logged 😴", "Keep going 💤", "Good sleep 🌙", "Excellent sleep 🌟",
  "Sweet dreams ✨", "Sleep matters 🛌", "Rest well 🌿", "Recharge your body ⚡",
  "Prioritize rest 💤", "Consistency is key 🔑", "Healthy sleep habits 🌙",
  "Sleep tight 😌", "Relax and unwind 🌌", "Better tomorrow 🌞", "Keep resting 🌟",
  "Dream big 🌠", "Nightly recharge 🌜", "Sleepy but strong 🛏️", "Recharge time ⚡",
  "Peaceful night 🌙", "Sleep well, live well 💫", "Sweet slumber 🌟", "Bedtime bliss 💤",
  "Nightly routine matters 🕰️", "Wake up refreshed ☀️", "Early to bed, early to rise 🌅",
  "Snooze and shine 🌞", "Sleep hygiene hero 🛌", "Nap smart 😴", "Restful night 🌌",
  "Calm sleep 🕊️", "Deep sleep 🌊", "Dreamland explorer 🌙", "Recharge your mind 🧠",
  "Quiet night 🌃", "Relax and rejuvenate 🌿", "Sleep warrior 🛏️", "Slumber strong 💪",
  "Nightly reset 🔄", "Sleep champion 🏆", "Sweet dreams maker 🌠", "Silent night ❄️",
  "Energy booster ⚡", "Mindful sleep 🧘", "Sleep balance ⚖️", "Goodnight world 🌎",
  "Bedtime peace 🌙", "Slumber bliss 😌", "Restful vibes 🌌", "Nighttime calm 🌙",
  "Rejuvenation mode 🔋", "Sleep excellence 🌟", "Dream chaser 🌠", "Sleep wellness 🛌"
];

const getColorByHours = (hours) => {
  if (hours < 5) return "#a00966ff";      // very low sleep
  if (hours < 7) return "#c25089ff";      // low/moderate
  if (hours <= 8) return "#a30d69ff";     // ideal
  return "#e08eb6ff";                     // oversleep
};

function getRandomBadge() {
  return badges[Math.floor(Math.random() * badges.length)];
}

// ✅ Proper grouping function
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

  return Object.values(grouped).map(e => ({
    ...e,
    duration_hours: Number(e.duration_hours.toFixed(1))
  }));
};

function Sleep({ userData }) {
  const [sleepHours, setSleepHours] = useState("");
  const [sleepHistory, setSleepHistory] = useState([]);
  const [editingSleep, setEditingSleep] = useState(null);
  const [timeframe, setTimeframe] = useState("daily");
  const [showHistory, setShowHistory] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const API_BASE = "http://127.0.0.1:8000/api";
  const email = localStorage.getItem("user_email");

  const graphData = groupByTimeframe(sleepHistory, timeframe);
    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const selectOption = (value) => {
    setTimeframe(value);
    setDropdownOpen(false);
  };


  // Fetch sleep history
  useEffect(() => {
    if (!email) return;
    const fetchSleepHistory = async () => {
      try {
        const res = await axios.get(`${API_BASE}/sleep/?user_email=${email}`);
        setSleepHistory(res.data);
      } catch (err) {
        console.error("Failed to fetch sleep history:", err);
        setSleepHistory([]);
      }
    };
    fetchSleepHistory();
  }, [email]);

  // Add sleep entry
  const handleAddSleep = async () => {
    if (!sleepHours || !email) return;
    try {
      const payload = {
        user_email: email,
        date: formatLocalDate(new Date()),
        duration_minutes: parseInt(sleepHours) * 60,
      };
      const res = await axios.post(`${API_BASE}/sleep/`, payload);
      setSleepHistory((prev) => [res.data, ...prev]);
      setSleepHours("");
    } catch (err) {
      console.error("Failed to add sleep:", err);
    }
  };

  // Update sleep entry
  const handleUpdateSleep = async () => {
    if (!editingSleep) return;
    const payload = {
      user_email: email,
      date: editingSleep.date?.split("T")[0] || formatLocalDate(new Date()),
      duration_minutes: parseInt(editingSleep.duration_hours) * 60,
      notes: editingSleep.notes || ""
    };
    try {
      const sleepId = editingSleep.id || editingSleep._id;
      const res = await axios.put(`${API_BASE}/sleep/${sleepId}/`, payload);
      setSleepHistory(prev =>
        prev.map(s =>
          (s.id || s._id) === sleepId
            ? { ...res.data, duration_hours: res.data.duration_minutes / 60 }
            : s
        )
      );
      setEditingSleep(null);
    } catch (err) {
      console.error("❌ Failed to update sleep:", err.response?.data || err.message);
      alert("❌ Update failed. Check console for details.");
    }
  };

  // Delete sleep entry
  const handleDeleteSleep = async (id) => {
    try {
      await axios.delete(`${API_BASE}/sleep/${id}/`);
      setSleepHistory((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      console.error("Failed to delete sleep:", err);
    }
  };

  const today = new Date().toDateString();
  const todayReport = sleepHistory.filter(
    (s) => new Date(s.date).toDateString() === today
  ).length;

  const thisWeekStart = new Date();
  thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
  const weeklyReport = sleepHistory.filter(
    (s) => new Date(s.date) >= thisWeekStart
  ).length;

  const sleepByDate = {};
  sleepHistory.forEach((s) => {
    const date = new Date(s.date).toDateString();
    if (!sleepByDate[date]) sleepByDate[date] = [];
    sleepByDate[date].push({ ...s, duration_hours: s.duration_minutes / 60 });
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const entry = payload[0].payload;
      return (
        <div
          style={{
            background: "#1e1e2f",
            color: "#fff",
            border: "1px solid #444",
            padding: "10px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          <p style={{ margin: 0, fontWeight: "bold" }}>{label}</p>
          <p style={{ margin: "4px 0" }}>
            Hours Slept: {entry.duration_hours.toFixed(1)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard-card">
      <h2>Sleep Tracker</h2>

      <p>
        <strong>Recommendation for {userData.medicalCondition}:</strong>{" "}
        {sleepRecommendations[userData.medicalCondition || "None"]}
      </p>

      {/* Add Sleep */}
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Hours slept"
          value={sleepHours}
          onChange={(e) => setSleepHours(e.target.value)}
          className="custom-input"
          style={{
            backgroundColor: "#c62f97ff",
            color: "#fbf0f0ff",
            border: "none",
            cursor: "pointer",
            padding: "6px 10px",
            borderRadius: "5px",
            marginRight: "10px"
          }}
        />
        <button
          onClick={handleAddSleep}
          style={{
            backgroundColor: "#c62f97ff",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            padding: "6px 10px",
            borderRadius: "5px",
            marginLeft: "10px"
          }}
        >
          Add Sleep
        </button>
      </div>

      {/* Edit Sleep */}
      {editingSleep && (
        <div className="edit-section">
          <h4 style={{ margin: 10, color: "#d3b0d3", fontWeight: "bold" }}>Edit Sleep</h4>
          <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
            <input
              type="number"
              value={editingSleep.duration_hours ?? editingSleep.duration_minutes / 60}
              onChange={(e) =>
                setEditingSleep((prev) => ({
                  ...prev,
                  duration_hours: e.target.value === "" ? "" : Number(e.target.value),
                }))
              }
              style={{
                backgroundColor: "#c62f97ff",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                padding: "6px 10px",
                borderRadius: "5px",
                marginLeft: "120px"
              }}
              placeholder="Hours"
            />
            <input
              type="date"
              value={editingSleep.date?.split("T")[0] || ""}
              onChange={(e) =>
                setEditingSleep((prev) => ({ ...prev, date: e.target.value }))
              }
              style={{
                backgroundColor: "#c62f97ff",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                padding: "6px 10px",
                borderRadius: "5px",
                marginRight: "60px"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
            <button
              onClick={handleUpdateSleep}
              style={{
                backgroundColor: "#991097ff",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                padding: "6px 14px",
                marginLeft: "230px"
              }}
            >
              Save
            </button>
            <button
              onClick={() => setEditingSleep(null)}
              style={{
                backgroundColor: "#c40f64ff",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                padding: "6px 14px",
                borderRadius: "5px",
                marginRight: "140px"
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Badge */}
      <div className="badge-section">
        <h3>{getRandomBadge()}</h3>
      </div>

      {/* Toggle Sleep History */}
      <div style={{ margin: "10px 0" }}>
        <button
          onClick={() => setShowHistory((prev) => !prev)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            backgroundColor: showHistory ? "#ab1269ff" : "#bc457dff",
            color: "white",
            fontWeight: "bold",
            transition: "background-color 0.3s"
          }}
        >
          {showHistory ? "Hide Sleep History" : "Show Sleep History"}
        </button>
      </div>

      {/* Sleep History */}
      {showHistory && (
        <div style={{ marginTop: "20px" }}>
          <h4>Sleep History</h4>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {Object.keys(sleepByDate)
              .sort((a, b) => new Date(b) - new Date(a))
              .map((date) =>
                sleepByDate[date].map((s) => (
                  <li key={s.id} style={{ marginBottom: "8px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "20px",
                        minWidth: "600px",
                      }}
                    >
                      <span style={{ width: "200px" }}>
                        <strong>{new Date(s.date).toDateString()}:</strong>
                      </span>
                      <span style={{ width: "150px" }}>
                        {s.duration_hours} hrs
                      </span>
                      <span style={{ width: "200px" }}>{s.notes}</span>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button
                          onClick={() => setEditingSleep({ ...s })}
                          style={{
                            backgroundColor: "#991097ff",
                            color: "#fff",
                            border: "none",
                            padding: "4px 10px",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.9rem",
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteSleep(s.id)}
                          style={{
                            backgroundColor: "#c40f64ff",
                            color: "#fff",
                            border: "none",
                            padding: "4px 10px",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.9rem",
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))
              )}
          </ul>
        </div>
      )}

      {/* Graph */}
      <div className="graph-section">
        <h4 style={{ margin: 10, color: "#d3b0d3", fontWeight: "bold" }}>
          Sleep Trend
        </h4>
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
          <BarChart data={graphData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 12]} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="duration_hours" radius={[8, 8, 0, 0]}>
              {graphData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={getColorByHours(entry.duration_hours)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Reports */}
      <div className="report-section">
        <p>Entries Today: {todayReport}</p>
        <p>Entries This Week: {weeklyReport}</p>
      </div>
    </div>
  );
}

export default Sleep;
