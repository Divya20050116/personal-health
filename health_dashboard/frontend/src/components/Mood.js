import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";

const API_BASE = "http://127.0.0.1:8000/api";

const moodMap = {
  happy: 5, joyful: 5, excited: 5, veryhappy: 5, motivated: 5, optimistic: 5, confident: 5,
  cheerful: 5, proud: 5, grateful: 5, energetic: 5, enthusiastic: 5, hopeful: 4, calm: 4,
  relaxed: 4, peaceful: 4, curious: 4, inspired: 4, playful: 4, creative: 4, neutral: 3,
  okay: 3, normal: 3, fine: 3, bored: 2, indifferent: 3, tired: 2, lazy: 2, sad: 2,
  disappointed: 2, bad: 2, down: 2, angry: 1, mad: 1, frustrated: 1, upset: 1, stressed: 2,
  anxious: 2, nervous: 2, worried: 2, lonely: 2, insecure: 2, overwhelmed: 2, drained: 2,
  depressed: 1, hopeless: 1, irritated: 1, restless: 2, guilty: 2, regretful: 2, jealous: 2,
  envy: 2
};

const moodNormalization = {
  Diabetes: "Stay positive; manage stress to control sugar",
  Heart: "Stay calm; avoid stress triggers",
  Hypertension: "Practice relaxation and meditation",
  None: "Maintain balanced lifestyle"
};

const badges = [
  "No mood logged 😐", "Keep journaling ✍️", "Great tracking 🌟",
  "Feeling good today 🙂", "Stay positive 💪", "Awesome consistency 🔥",
  "Take a deep breath 🌿", "You're doing amazing! 🌈", "Reflect and grow 🌱",
  "Shine bright ✨", "Mindful moments 🧘‍♀️", "Keep smiling 😄", "Progress over perfection 🏆",
  "Small wins matter 🏅", "Keep it up 💖", "Celebrate yourself 🎉", "Joyful journey 🌸",
  "Positive vibes only 🌞", "You got this 💪", "Keep the streak alive 🔥", "Inner peace 🌿",
  "Happiness hunter 🐦", "Gratitude champion 🙏", "Keep shining ✨", "Embrace today 🌈",
  "Consistency is key 🔑", "Self-love advocate 💖", "Radiate positivity 🌟", "You are enough 💯",
  "Mindful warrior 🥋", "Good vibes only 🌊", "Daily joy 🌸", "Keep growing 🌱",
  "Your efforts matter 💪", "Stay motivated 💥", "Smiles incoming 😁", "Grateful heart ❤️",
  "Peaceful mind 🕊️", "Joyful soul 🌼", "Happiness seeker 🌟", "Keep believing ✨",
  "Positivity ninja 🥷", "Shine on 🌞", "Cheerful spirit 🌈", "Daily happiness 🏵️",
  "Encouragement king 👑", "Mindful journey 🧭", "Good mood generator ⚡", "Keep thriving 🌱",
  "Optimism master 🌟", "Bright days ahead ☀️", "Happy vibes only 😎", "You’re a rockstar 🌟"
];


const getColorByScore = (score) => {
  if (score <= 2) return "#a00966ff";
  if (score === 3) return "#c25089ff";
  if (score === 4) return "#a30d69ff";
  if (score === 5) return "#b10553ff";
  return "#c35087ff";
};

const groupByTimeframe = (data, frame) => {
  const grouped = {};

  data.forEach(entry => {
    const d = new Date(entry.date);
    let key, sortKey;

    if (frame === "daily") {
      key = d.toDateString();
      sortKey = d;
    } else if (frame === "weekly") {
      const start = new Date(d);
      start.setDate(d.getDate() - d.getDay()); // Sunday as start
      key = `Week of ${start.toDateString()}`;
      sortKey = start;
    } else if (frame === "monthly") {
      key = `${d.toLocaleString("default", { month: "long" })} ${d.getFullYear()}`;
      sortKey = new Date(d.getFullYear(), d.getMonth(), 1); // 1st of that month
    }

    if (!grouped[key]) grouped[key] = { date: key, sortKey, scoreSum: 0, count: 0, note: [] };

    grouped[key].scoreSum += entry.score;
    grouped[key].count++;
    grouped[key].note.push(entry.note);
  });

  return Object.values(grouped)
    .map(g => ({
      date: g.date,                // label for X-axis
      score: g.scoreSum / g.count, // average
      note: g.note.join(", "),     // merged notes
      sortKey: g.sortKey           // real date for sorting
    }))
    .sort((a, b) => a.sortKey - b.sortKey);
};


const getRandomBadge = () => badges[Math.floor(Math.random() * badges.length)];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const entry = payload[0].payload;
    return (
      <div style={{ background: "#1e1e2f", color: "#fff", padding: "10px", borderRadius: "8px" }}>
        <p><strong>{label}</strong></p>
        <p>Avg Score: {entry.score.toFixed(1)}</p>
        <p>Notes: {entry.note}</p>
      </div>
    );
  }
  return null;
};

function Mood({ userData }) {
  const [moodEntry, setMoodEntry] = useState("");
  const [moodHistory, setMoodHistory] = useState([]);
  const [editingMood, setEditingMood] = useState(null);
  const [timeframe, setTimeframe] = useState("daily");
  const [showHistory, setShowHistory] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const email = localStorage.getItem("user_email");

  useEffect(() => {
    if (!email) return;
    axios.get(`${API_BASE}/mood/?user_email=${email}`)
      .then(res => setMoodHistory(res.data))
      .catch(err => {
        console.error("Failed to fetch moods:", err);
        setMoodHistory([]);
      });
  }, [email]);
const graphData = groupByTimeframe(moodHistory, timeframe);
const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const selectOption = (value) => {
    setTimeframe(value);
    setDropdownOpen(false);
  };

  const calculateScore = (note) => {
    const moods = note
      .toLowerCase()
      .split(",")
      .map(m => m.trim().replace(/\s+/g, ""))
      .map(m => moodNormalization[m] || m); // normalize

    const scores = moods.map(m => moodMap[m]).filter(Boolean);
    return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 3;
  };

  const handleAddMood = async () => {
    if (!moodEntry || !email) return;
    const payload = {
      user_email: email,
      date: new Date().toISOString().split("T")[0],
      note: moodEntry,
      score: calculateScore(moodEntry),
    };
    try {
      const res = await axios.post(`${API_BASE}/mood/`, payload);
      setMoodHistory(prev => [res.data, ...prev]);
      setMoodEntry("");
    } catch (err) {
      console.error("❌ Failed to add mood:", err);
    }
  };

  const handleUpdateMood = async () => {
    if (!editingMood) return;

    const formattedDate = editingMood.date
      ? editingMood.date.split("T")[0]
      : new Date().toISOString().split("T")[0];

    const updatedNotes = editingMood.note.split(",").map(n => n.trim());

    try {
      const promises = editingMood.ids.map((id, i) =>
        axios.put(`${API_BASE}/mood/${id}/`, {
          user_email: email,
          date: formattedDate,
          note: updatedNotes[i] || "",
          score: calculateScore(updatedNotes[i] || "")
        })
      );

      const res = await Promise.all(promises);

      setMoodHistory(prev =>
        prev.map(m => {
          const index = editingMood.ids.indexOf(m.id || m._id);
          return index !== -1 ? res[index].data : m;
        })
      );

      setEditingMood(null);
    } catch (err) {
      console.error("❌ Failed to update mood:", err);
      alert("❌ Update failed. Check console for details.");
    }
  };

  const handleDeleteMood = async (id) => {
    try {
      await axios.delete(`${API_BASE}/mood/${id}/`);
      setMoodHistory(prev => prev.filter(m => (m.id || m._id) !== id));
    } catch (err) {
      console.error("❌ Failed to delete mood:", err);
    }
  };

  const aggregateMoodData = () => {
    const map = {};
    moodHistory.forEach(m => {
      const dateKey = new Date(m.date).toDateString();
      if (!map[dateKey]) map[dateKey] = { date: dateKey, score: 0, count: 0, note: [], idList: [] };
      map[dateKey].score += m.score;
      map[dateKey].count++;
      map[dateKey].note.push(m.note);
      map[dateKey].idList.push(m.id || m._id);
    });
    return Object.values(map).map(d => ({
      date: d.date,
      score: d.score / d.count,
      note: d.note.join(", "),
      ids: d.idList // all ids for editing
    })).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const today = new Date().toDateString();
  const todayReport = moodHistory.filter(m => new Date(m.date).toDateString() === today).length;
  const thisWeekStart = new Date(); thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
  const weeklyReport = moodHistory.filter(m => new Date(m.date) >= thisWeekStart).length;

  return (
    <div className="dashboard-card">
      <h2>Mood Tracker</h2>
      <p><strong>Recommendation for {userData.medicalCondition}:</strong> {moodNormalization[userData.medicalCondition || "None"]}</p>

      {/* Add Mood */}
      <div>
        <input value={moodEntry} onChange={e => setMoodEntry(e.target.value)} placeholder="Enter your mood" className="custom-input"
        style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fbf0f0ff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginRight: "10px" 
         
      }} />
        <button onClick={handleAddMood}
        style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginLeft: "10px"
         
      }}>Add Mood</button>
      </div>

      {/* Edit Mood */}
      {editingMood && (
        <div className="edit-section">
          <h4
    style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>Edit Mood</h4>
  <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
          <input value={editingMood.note} onChange={e => setEditingMood(prev => ({ ...prev, note: e.target.value }))}
          style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginLeft: "120px" 
         
      }} />
          <input type="date" value={editingMood.date?.split("T")[0]} onChange={e => setEditingMood(prev => ({ ...prev, date: e.target.value }))} 
          style={{
        backgroundColor: "#c62f97ff", // red
        color: "#fff",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: "5px",
        marginRight: "60px"
        
       
         
      }}/></div>
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button onClick={handleUpdateMood}
          style={{
        backgroundColor: "#991097ff", // red
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",padding: "6px 14px",
        marginLeft: "230px"  
          
      }}>Save</button>
          <button onClick={() => setEditingMood(null)}
            style={{
        backgroundColor: "#c40f64ff", // red
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",padding: "6px 14px",
        marginLeft: "10px"  
          
      }}>Cancel</button>
        </div></div>
      )}
        
      <div className="badge-section"><h3>{getRandomBadge()}</h3></div>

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
  }}>{showHistory ? "Hide Mood History" : "Show Mood History"}</button>
      {showHistory && (
        <div style={{ marginTop: "20px" }}>
          <h4>Mood History</h4>
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {aggregateMoodData()
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((entry) => (
                <li key={entry.date} style={{ marginBottom: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", minWidth: "600px" }}>
                    <span style={{ width: "200px" }}><strong>{new Date(entry.date).toDateString()}:</strong></span>
                    <span style={{ width: "150px" }}>Score: {entry.score.toFixed(1)}</span>
                    <span style={{ width: "200px" }}>{entry.note}</span>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        onClick={() => {
                          // Select all moods for that day
                          const dayMoods = moodHistory.filter(m => new Date(m.date).toDateString() === entry.date);
                          setEditingMood({
                            note: dayMoods.map(m => m.note).join(", "),
                            date: dayMoods[0].date,
                            ids: dayMoods.map(m => m.id || m._id)
                          });
                        }}
                        style={{ backgroundColor: "#991097ff", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => entry.ids.forEach(id => handleDeleteMood(id))}
                        style={{ backgroundColor: "#c40f64ff", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}
       <h4
        style={{ 
    margin: 10, 
    color: "#d3b0d3", // color for the heading
    fontWeight: "bold" 
  }}>Mood Trend</h4>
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
      {/* Graph */}
      <ResponsiveContainer width="100%" height={300}>
  <BarChart data={graphData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="date" />
    <YAxis domain={[0, 5]} />
    <Tooltip content={<CustomTooltip />} />
    <Bar dataKey="score" radius={[8, 8, 0, 0]}>
      {graphData.map((entry, i) => (
        <Cell key={i} fill={getColorByScore(entry.score)} />
      ))}
    </Bar>
  </BarChart>
</ResponsiveContainer>


      <div>
        <p>Entries Today: {todayReport}</p>
        <p>Entries This Week: {weeklyReport}</p>
      </div>
    </div>
  );
}

export default Mood;
