import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const email = localStorage.getItem("user_email"); // stored on login
      if (!email) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`http://127.0.0.1:8000/api/get_health_data/?email=${email}`);
        if (!res.ok) throw new Error("Failed to fetch user data");
        const data = await res.json();
        setUserData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) return <p>Loading user data...</p>;
  if (!userData) return <p>No user data found. Please go back and enter your info.</p>;

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Personalized Health Dashboard</h1>

      {/* User Info */}
      <div className="dashboard-card">
        <h2>User Information</h2>
        <p><strong>Weight:</strong> {userData.weight} kg</p>
        <p><strong>Age:</strong> {userData.age} years</p>
        <p><strong>Gender:</strong> {userData.gender}</p>
        <p><strong>Medical Condition:</strong> {userData.medicalCondition}</p>
        
      </div>

      {/* Meals */}
      <div className="dashboard-card">
        <h2>🍽️ Meal Recommendations</h2>
        <p>Check your personalized meal recommendations</p>
        <Link to="/meal-details" state={{ userData }} className="details-button">
          View Meal Details →
        </Link>
      </div>

      {/* Workouts */}
      <div className="dashboard-card">
        <h2>💪 Workout Tracker</h2>
        <p>See your workout recommendations and progress</p>
        <Link to="/workout-details" state={{ userData }} className="details-button">
          View Workout Details →
        </Link>
      </div>

      {/* Sleep */}
      <div className="dashboard-card">
        <h2>😴 Sleep Tracker</h2>
        <p>Check your sleep progress and history</p>
        <Link to="/sleep-details" state={{ userData }} className="details-button">
          View Sleep Details →
        </Link>
      </div>

      {/* Water */}
      <div className="dashboard-card">
        <h2>💧 Water Tracker</h2>
        <p>Check your hydration progress and history </p>
        <Link to="/water-details" state={{ userData }} className="details-button">
          View Water Details →
        </Link>
      </div>

      {/* Mood */}
      <div className="dashboard-card">
        <h2>😊 Mood Tracker</h2>
        <p>Track your mood patterns and journaling</p>
        <Link to="/mood-details" state={{ userData }} className="details-button">
          View Mood Details →
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
