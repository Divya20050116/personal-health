import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import allWorkouts from "../data/workoutsData";
import "./Dashboard.css";

const API_BASE = "http://127.0.0.1:8000/api";

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#1e1e2f",
          color: "#fff",
          padding: "10px",
          borderRadius: "8px",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        <p><strong>{label}</strong></p>
        {payload.map((entry, index) => (
          <p key={index}>{entry.name}: {entry.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

function Workouts({ userData }) {
  const [workoutType, setWorkoutType] = useState("Cardio");
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [timeframe, setTimeframe] = useState("daily");
  const [dropdownOpen, setDropdownOpen] = useState(false); // custom dropdown state

  const email = localStorage.getItem("user_email");
  const today = new Date().toDateString();

  // Fetch completed workouts
  useEffect(() => {
    if (!email) return;
    const fetchCompleted = async () => {
      try {
        const res = await axios.get(`${API_BASE}/workouts/?user_email=${email}`);
        setCompletedWorkouts(res.data);
      } catch (err) {
        console.error("Failed to fetch workouts:", err);
      }
    };
    fetchCompleted();
  }, [email]);

  // Filter workouts based on condition
  const filteredWorkouts = allWorkouts.filter((w) => {
    const userCondition = (userData.medicalCondition || "None").toLowerCase();
    const workoutCondition = w.condition.toLowerCase();
    const conditionMatches =
      userCondition === "none"
        ? workoutCondition === "none"
        : workoutCondition === userCondition;
    return (
      conditionMatches && w.type.toLowerCase() === workoutType.toLowerCase()
    );
  });

  // Complete workout
  const handleCompleteWorkout = async (workout) => {
    if (!email) return;
    const isDone = completedWorkouts.some(
      (c) =>
        c.name === workout.name &&
        new Date(c.timestamp || c.date).toDateString() === today
    );
    if (isDone) return;

    try {
      const payload = {
        user_email: email,
        name: workout.name,
        type: workout.type,
        duration: workout.duration,
        calories: workout.calories,
        date: new Date().toISOString(),
      };
      const res = await axios.post(`${API_BASE}/workouts/`, payload);
      setCompletedWorkouts((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Failed to complete workout:", err);
    }
  };

  // Delete workout
  const handleDeleteWorkout = async (id) => {
    try {
      await axios.delete(`${API_BASE}/workouts/${id}/`);
      setCompletedWorkouts((prev) => prev.filter((w) => w.id !== id));
    } catch (err) {
      console.error("Failed to delete workout:", err);
    }
  };

  // Update workout
  const handleUpdateWorkout = async () => {
    if (!editingWorkout) return;

    try {
      const workoutId = editingWorkout.id || editingWorkout._id;
      const payload = {
        user_email: email,
        name: editingWorkout.name,
        type: editingWorkout.type,
        duration: editingWorkout.duration,
        calories: editingWorkout.calories,
        date: editingWorkout.date
          ? new Date(editingWorkout.date).toISOString()
          : new Date().toISOString(),
      };

      const res = await axios.put(`${API_BASE}/workouts/${workoutId}/`, payload);
      setCompletedWorkouts((prev) =>
        prev.map((w) => (w.id === workoutId || w._id === workoutId ? res.data : w))
      );
      setEditingWorkout(null);
    } catch (err) {
      console.error("Failed to update workout:", err);
    }
  };

  // Grouping for graphs
  const groupByTimeframe = (data, frame) => {
    const grouped = {};
    data.forEach((entry) => {
      const d = new Date(entry.timestamp || entry.date);
      let key;
      if (frame === "daily") key = d.toDateString();
      else if (frame === "weekly") {
        const start = new Date(d);
        start.setDate(d.getDate() - d.getDay());
        key = `Week of ${start.toDateString()}`;
      } else if (frame === "monthly")
        key = `${d.toLocaleString("default", { month: "long" })} ${d.getFullYear()}`;

      if (!grouped[key])
        grouped[key] = { date: key, count: 0, totalCalories: 0, totalDuration: 0, cardio: 0, strength: 0, flexibility: 0 };

      grouped[key].count += 1;
      grouped[key].totalCalories += entry.calories;
      grouped[key].totalDuration += entry.duration;
      if (entry.type === "Cardio") grouped[key].cardio += 1;
      if (entry.type === "Strength") grouped[key].strength += 1;
      if (entry.type === "Flexibility") grouped[key].flexibility += 1;
    });
    return Object.values(grouped);
  };

  const graphData = groupByTimeframe(completedWorkouts, timeframe);

  // Custom dropdown toggle
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const selectOption = (value) => {
    setTimeframe(value);
    setDropdownOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".custom-dropdown")) setDropdownOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="dashboard-card">
      <h2>Workout Tracker</h2>
      <h3>Recommended Workouts for {userData.medicalCondition || "General"}</h3>

      {/* Workout Tabs */}
      <div className="workout-tabs" style={{ display: "flex", justifyContent: "center", gap: "15px", margin: "20px 0" }}>
        {["Cardio", "Strength", "Flexibility"].map((type) => (
          <button
            key={type}
            onClick={() => setWorkoutType(type)}
            style={{
              padding: "10px 20px",
              backgroundColor: workoutType === type ? "#ab1269ff" : "#bd548aff",
              color: workoutType === type ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "background-color 0.3s",
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Recommended Workouts */}
      <ul className="workout-list">
        {filteredWorkouts.length === 0 ? (
          <p>No {workoutType} workouts for {userData.medicalCondition}</p>
        ) : (
          filteredWorkouts.map((w, i) => {
            const isDone = completedWorkouts.some(
              (c) =>
                c.name === w.name &&
                new Date(c.timestamp || c.date).toDateString() === today
            );
            return (
              <li key={i} className="workout-item">
                <img src={w.image} alt={w.name} className="workout-image" />
                <div>
                  <strong>{w.name}</strong>
                  <p>Duration: {w.duration} min | Calories: {w.calories} kcal</p>
                  <button
                    onClick={() => handleCompleteWorkout(w)}
                    disabled={isDone}
                    style={{
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: isDone ? "not-allowed" : "pointer",
                      backgroundColor: isDone ? "#bc457dff" : "#ab1269ff",
                      color: "white",
                      fontWeight: "bold",
                      transition: "background-color 0.3s",
                    }}
                  >
                    {isDone ? "Done" : "Complete"}
                  </button>
                </div>
              </li>
            );
          })
        )}
      </ul>

      {/* Edit Workout Form */}
      {editingWorkout && (
        <div className="edit-section">
          <h4 style={{ margin: 10, color: "#d3b0d3", fontWeight: "bold" }}>Edit Workout</h4>

          {/* Inputs */}
          <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
            <input
              type="text"
              value={editingWorkout.name}
              onChange={(e) => setEditingWorkout(prev => ({ ...prev, name: e.target.value }))}
              style={{ backgroundColor: "#c62f97ff", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "5px", marginRight: "10px" }}
            />
            <input
              type="number"
              value={editingWorkout.duration}
              onChange={(e) => setEditingWorkout(prev => ({ ...prev, duration: Number(e.target.value) }))}
              style={{ backgroundColor: "#c62f97ff", color: "#fff", border: "none", padding: "6px 20px", borderRadius: "5px", marginRight: "10px" }}
            />
            <input
              type="number"
              value={editingWorkout.calories}
              onChange={(e) => setEditingWorkout(prev => ({ ...prev, calories: Number(e.target.value) }))}
              style={{ backgroundColor: "#c62f97ff", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "5px", marginRight: "60px" }}
            />
          </div>

          {/* Custom Dropdown for Type + Date */}
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <div className="custom-dropdown" style={{ marginLeft: "170px" }}>
              <div className="selected" onClick={toggleDropdown}>{editingWorkout.type}</div>
              {dropdownOpen && (
                <ul className="options">
                  {["Cardio", "Strength", "Flexibility"].map(type => (
                    <li key={type} onClick={() => { setEditingWorkout(prev => ({ ...prev, type })); setDropdownOpen(false); }}>{type}</li>
                  ))}
                </ul>
              )}
            </div>
            <input
              type="date"
              value={editingWorkout.date ? new Date(editingWorkout.date).toISOString().split("T")[0] : ""}
              onChange={(e) => setEditingWorkout(prev => ({ ...prev, date: e.target.value }))}
              style={{ backgroundColor: "#c62f97ff", color: "#efe6eeff", border: "none", padding: "6px 20px", borderRadius: "5px", marginRight: "70px" }}
            />
          </div>

          {/* Save + Cancel */}
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={handleUpdateWorkout} style={{ backgroundColor: "#991097ff", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "5px", cursor: "pointer", marginLeft: "230px" }}>Save</button>
            <button onClick={() => setEditingWorkout(null)} style={{ backgroundColor: "#c40f64ff", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "5px", cursor: "pointer", marginRight: "140px" }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Workout History */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setShowHistory(prev => !prev)}
          style={{ padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer", backgroundColor: showHistory ? "#ab1269ff" : "#bc457dff", color: "white", fontWeight: "bold", transition: "background-color 0.3s" }}
        >
          {showHistory ? "Hide Workout History" : "Show Workout History"}
        </button>

        {showHistory && (
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {completedWorkouts
              .sort((a, b) => new Date(b.timestamp || b.date) - new Date(a.timestamp || a.date))
              .map((w) => (
                <li key={w.id} style={{ marginBottom: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", minWidth: "600px" }}>
                    <span style={{ width: "200px" }}><strong>{new Date(w.timestamp || w.date).toDateString()}:</strong></span>
                    <span style={{ width: "200px" }}>{w.name} ({w.type}) | {w.duration} min | {w.calories} kcal</span>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={() => setEditingWorkout(w)} style={{ backgroundColor: "#991097ff", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem" }}>Edit</button>
                      <button onClick={() => handleDeleteWorkout(w.id)} style={{ backgroundColor: "#c40f64ff", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem" }}>Delete</button>
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        )}
      </div>

      {/* Graph Section */}
      <div className="graph-section">
        <h4 style={{ margin: 10, color: "#d3b0d3", fontWeight: "bold" }}>Workout Trend</h4>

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
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="count" name="Workouts" fill="#a00966ff" radius={[8, 8, 0, 0]} />
            <Bar dataKey="totalCalories" name="Calories Burned" fill="#c25089ff" />
            <Bar dataKey="totalDuration" name="Duration (min)" fill="#a30d69ff" />
          </BarChart>
        </ResponsiveContainer>

        <h4 style={{ color: "#d3b0d3", fontWeight: "bold", textAlign: "center", margin: "10px 0" }}>Workout Types Breakdown</h4>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={graphData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="cardio" stackId="a" name="Cardio" fill="#a65085ff" />
            <Bar dataKey="strength" stackId="a" name="Strength" fill="#ea4ca8ff" />
            <Bar dataKey="flexibility" stackId="a" name="Flexibility" fill="#ec0b96ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Workouts;
