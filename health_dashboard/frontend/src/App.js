import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterPage from "./RegisterPage";
import OtpPage from './OtpPage';
import Dashboard from "./components/Dashboard";
import Workout from "./components/Workout";
import Meal from "./components/Meal";
import Medical from "./components/Medical";
import Mood from "./components/Mood";
import Sleep from "./components/Sleep";
import Water from "./components/Water";
import Weight from "./components/Weight";
import WeightPage from "./components/WeightPage";
import WaterDetails from "./components/WaterDetails";
import SleepDetails from "./components/SleepDetails";
import MoodDetails from "./components/MoodDetails";
import MealDetails from "./components/MealDetails";
import WorkoutDetails from "./components/WorkoutDetails";
import RecipeDetails from "./components/RecipeDetails";
import LoginPage from "./LoginPage";
import ForgotPasswordPage from "./ForgotPasswordPage";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* 👇 Default should be Login */}
          <Route path="/" element={<LoginPage />} />

          {/* Auth routes */}
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<OtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Dashboard & features */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/weightpage" element={<WeightPage />} />
          <Route path="/water-details" element={<WaterDetails />} />
          <Route path="/sleep-details" element={<SleepDetails />} />
          <Route path="/mood-details" element={<MoodDetails />} />
          <Route path="/workout-details" element={<WorkoutDetails />} />
          <Route path="/meal-details" element={<MealDetails />} />
          <Route path="/recipe-details" element={<RecipeDetails />} />

          {/* Health tracking */}
          <Route path="/meal" element={<Meal />} />
          <Route path="/sleep" element={<Sleep />} />
          <Route path="/mood" element={<Mood />} />
          <Route path="/water" element={<Water />} />
          <Route path="/weight" element={<Weight />} />
          <Route path="/medical" element={<Medical />} />

          {/* Fallback → Login */}
          <Route path="*" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
