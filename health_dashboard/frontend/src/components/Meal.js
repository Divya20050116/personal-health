import React, { useState } from "react"; // remove useEffect

import { useNavigate } from "react-router-dom";

// Meal.js
const allMeals = [
  // ------------------- Diabetes -------------------
  // Vegetarian
  { name: "Veggie Salad", image: "/images/veggie salad.jpeg", calories: 120, protein: 5, fat: 2, sugar: 3, type: "Veg", condition: "Diabetes" },
  { name: "Grilled Tofu", image: "/images/grilled-tofu.jpg", calories: 150, protein: 12, fat: 6, sugar: 2, type: "Veg", condition: "Diabetes" },
  { name: "Oatmeal Bowl", image: "/images/oatsbowl.avif", calories: 180, protein: 6, fat: 3, sugar: 4, type: "Veg", condition: "Diabetes" },
  { name: "Vegetable Soup", image: "/images/vegg soup.jpg", calories: 90, protein: 3, fat: 1, sugar: 2, type: "Veg", condition: "Diabetes" },
  { name: "Chickpea Curry", image: "/images/chickpea-curry.jpg", calories: 200, protein: 10, fat: 5, sugar: 3, type: "Veg", condition: "Diabetes" },
  { name: "Quinoa Salad", image: "/images/quinoa salad.jpeg", calories: 160, protein: 7, fat: 4, sugar: 2, type: "Veg", condition: "Diabetes" },
  { name: "Steamed Broccoli", image: "/images/steam broccoli.jpeg", calories: 50, protein: 4, fat: 0, sugar: 1, type: "Veg", condition: "Diabetes" },
  { name: "Paneer Stir Fry", image: "/images/panner stir fry.jpg", calories: 220, protein: 15, fat: 10, sugar: 2, type: "Veg", condition: "Diabetes" },
  { name: "Lentil Soup", image: "/images/lentil soup.jpg", calories: 180, protein: 9, fat: 3, sugar: 2, type: "Veg", condition: "Diabetes" },
  { name: "Spinach Wrap", image: "/images/spinach-wrap.jpg", calories: 140, protein: 6, fat: 3, sugar: 1, type: "Veg", condition: "Diabetes" },

  // Non-Vegetarian
  { name: "Grilled Chicken", image: "/images/grilled-chicken.jpg", calories: 200, protein: 25, fat: 6, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Fish Curry", image: "/images/fish curry.jpeg", calories: 220, protein: 20, fat: 8, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Boiled Egg", image: "/images/boiled eggs.jpeg", calories: 70, protein: 6, fat: 5, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Chicken Salad", image: "/images/chicken salad.jpeg", calories: 180, protein: 22, fat: 5, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Turkey Sandwich", image: "/images/turkey sandwich.jpg", calories: 200, protein: 18, fat: 6, sugar: 2, type: "Non-Veg", condition: "Diabetes" },
  { name: "Grilled Salmon", image: "/images/grilled-salmon.avif", calories: 250, protein: 23, fat: 12, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Egg White Omelette", image: "/images/egg white omelett.jpeg", calories: 100, protein: 10, fat: 3, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Shrimp Stir Fry", image: "/images/shrimp-stir-fry.jpg", calories: 210, protein: 20, fat: 7, sugar: 1, type: "Non-Veg", condition: "Diabetes" },
  { name: "Chicken Soup", image: "/images/Chicken-Soup.jpg", calories: 150, protein: 18, fat: 4, sugar: 0, type: "Non-Veg", condition: "Diabetes" },
  { name: "Grilled Mackerel", image: "/images/grilled-mackerel.webp", calories: 230, protein: 22, fat: 11, sugar: 0, type: "Non-Veg", condition: "Diabetes" },

  // ------------------- Hypertension -------------------
  // Vegetarian
  { name: "Cucumber Salad", image: "/images/cucumber-salad.jpg", calories: 80, protein: 2, fat: 1, sugar: 2, type: "Veg", condition: "Hypertension" },
  { name: "Boiled Sweet Potato", image: "/images/sweet-potato.webp", calories: 120, protein: 2, fat: 0, sugar: 3, type: "Veg", condition: "Hypertension" },
  { name: "Steamed Veggies", image: "/images/Steamed-Veg.jpg", calories: 50, protein: 3, fat: 0, sugar: 1, type: "Veg", condition: "Hypertension" },
  { name: "Tomato Soup", image: "/images/tomato-soup.jpg", calories: 60, protein: 2, fat: 1, sugar: 3, type: "Veg", condition: "Hypertension" },
  { name: "Quinoa Bowl", image: "/images/Quinoa-Bowl.jpg", calories: 160, protein: 6, fat: 3, sugar: 2, type: "Veg", condition: "Hypertension" },
  { name: "Vegetable Stir Fry", image: "/images/Vegetable Stir Fry.jpeg", calories: 140, protein: 5, fat: 4, sugar: 2, type: "Veg", condition: "Hypertension" },
  { name: "Lentil Salad", image: "/images/lentil salad.jpg", calories: 170, protein: 8, fat: 3, sugar: 2, type: "Veg", condition: "Hypertension" },
  { name: "Steamed Spinach", image: "/images/boiles spinach.jpeg", calories: 40, protein: 3, fat: 0, sugar: 1, type: "Veg", condition: "Hypertension" },
  { name: "Veg Wrap", image: "/images/veg-wraps.webp", calories: 130, protein: 5, fat: 3, sugar: 2, type: "Veg", condition: "Hypertension" },
  { name: "Chickpea Salad", image: "/images/chickpea-salad.webp", calories: 180, protein: 9, fat: 4, sugar: 2, type: "Veg", condition: "Hypertension" },

  // Non-Veg
  { name: "Grilled Chicken Breast", image: "/images/grilled-chicken.jpg", calories: 200, protein: 25, fat: 6, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Baked Fish", image: "/images/Baked-fish.jpg", calories: 220, protein: 20, fat: 8, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Egg Salad", image: "/images/Egg-salad.jpg", calories: 150, protein: 12, fat: 5, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Shrimp Salad", image: "/images/shirm salad.jpeg", calories: 180, protein: 18, fat: 6, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Turkey Wrap", image: "/images/Turkey-Wrap.jpg", calories: 200, protein: 18, fat: 6, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Grilled Salmon", image: "/images/grilled-salmon.avif", calories: 250, protein: 23, fat: 12, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Chicken Stir Fry", image: "/images/chicken-stir-fry.jpg", calories: 210, protein: 20, fat: 7, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Boiled Eggs", image:  "/images/boiled eggs.jpeg", calories: 140, protein: 12, fat: 6, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Chicken Soup", image: "/images/Chicken-Soup.jpg", calories: 150, protein: 18, fat: 5, sugar: 0, type: "Non-Veg", condition: "Hypertension" },
  { name: "Grilled Shrimp", image: "/images/grilled-shrimp.jpg", calories: 200, protein: 20, fat: 7, sugar: 0, type: "Non-Veg", condition: "Hypertension" },

  // ------------------- Heart Disease -------------------
  // Vegetarian
  { name: "Oatmeal Porridge", image: "/images/Oatmeal Porridge.jpeg", calories: 150, protein: 5, fat: 2, sugar: 3, type: "Veg", condition: "Heart" },
  { name: "Vegetable Juice", image: "/images/Vegetable Juice.jpeg", calories: 90, protein: 2, fat: 0, sugar: 4, type: "Veg", condition: "Heart" },
  { name: "Steamed Veggies", image: "/images/Steamed-Veg.jpg", calories: 50, protein: 3, fat: 0, sugar: 2, type: "Veg", condition: "Heart" },
  { name: "Brown Rice Salad", image: "/images/Brown Rice Salad.jpg", calories: 180, protein: 5, fat: 2, sugar: 3, type: "Veg", condition: "Heart" },
  { name: "Chickpea Salad", image: "/images/chickpea-salad.webp", calories: 160, protein: 7, fat: 3, sugar: 2, type: "Veg", condition: "Heart" },
  { name: "Grilled Tofu", image: "/images/grilled-tofu.jpg", calories: 150, protein: 12, fat: 6, sugar: 2, type: "Veg", condition: "Heart" },
  { name: "Lentil Soup", image: "/images/lentil soup.jpg", calories: 180, protein: 9, fat: 3, sugar: 2, type: "Veg", condition: "Heart" },
  { name: "Spinach Salad", image: "/images/Steamed-Veg.jpg", calories: 120, protein: 5, fat: 2, sugar: 2, type: "Veg", condition: "Heart" },
  { name: "Veg Wrap", image: "/images/veg-wraps.webp", calories: 140, protein: 6, fat: 3, sugar: 1, type: "Veg", condition: "Heart" },
  { name: "Steamed Broccoli", image: "/images/steam broccoli.jpeg", calories: 50, protein: 4, fat: 0, sugar: 1, type: "Veg", condition: "Heart" },

  // Non-Veg
  { name: "Grilled Salmon", image: "/images/grilled-salmon.avif", calories: 250, protein: 23, fat: 12, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Chicken Breast", image: "/images/Chicken Breast.jpeg", calories: 200, protein: 25, fat: 6, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Boiled Eggs", image: "/images/boiled eggs.jpeg", calories: 140, protein: 12, fat: 6, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Grilled Shrimp", image: "/images/grilled-shrimp.jpg", calories: 200, protein: 20, fat: 7, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Tuna Salad", image: "/images/Tuna Salad.jpg", calories: 220, protein: 22, fat: 8, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Turkey Breast", image: "/images/Turkey Breast.jpeg", calories: 180, protein: 20, fat: 5, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Fish Soup", image: "/images/Fish Soup.jpeg", calories: 160, protein: 18, fat: 4, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Chicken Soup", image: "/images/Chicken-Soup.jpg", calories: 150, protein: 18, fat: 5, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Boiled Shrimp", image: "/images/Boiled Shrimp.jpeg", calories: 140, protein: 18, fat: 3, sugar: 0, type: "Non-Veg", condition: "Heart" },
  { name: "Grilled Mackerel", image: "/images/grilled-mackerel.webp", calories: 230, protein: 22, fat: 11, sugar: 0, type: "Non-Veg", condition: "Heart" },

  // ------------------- None (General) -------------------
{ name: "Fruit Salad", image: "/images/fruitsalad.jpeg", calories: 100, protein: 2, fat: 0, sugar: 12, type: "Veg", condition: "None" },
{ name: "Veg Sandwich", image: "/images/Veg Sandwich.jpeg", calories: 180, protein: 6, fat: 4, sugar: 3, type: "Veg", condition: "None" },
{ name: "Oatmeal", image: "/images/Oatmeal Porridge.jpeg", calories: 150, protein: 5, fat: 2, sugar: 3, type: "Veg", condition: "None" },
{ name: "Paneer Tikka", image: "/images/paneertikka.jpg", calories: 200, protein: 12, fat: 10, sugar: 2, type: "Veg", condition: "None" },
{ name: "Veg Soup", image: "/images/vegg soup.jpg", calories: 90, protein: 3, fat: 1, sugar: 2, type: "Veg", condition: "None" },
{ name: "Veg Wrap", image: "/images/veg-wraps.webp", calories: 140, protein: 6, fat: 3, sugar: 1, type: "Veg", condition: "None" },
{ name: "Quinoa Salad", image: "/images/quinoa salad.jpeg", calories: 160, protein: 7, fat: 4, sugar: 2, type: "Veg", condition: "None" },
{ name: "Steamed Broccoli", image: "/images/steam broccoli.jpeg", calories: 50, protein: 4, fat: 0, sugar: 1, type: "Veg", condition: "None" },
{ name: "Chickpea Salad", image: "/images/chickpea-salad.webp", calories: 180, protein: 9, fat: 4, sugar: 2, type: "Veg", condition: "None" },
{ name: "Brown Rice Salad", image: "/images/Brown Rice Salad.jpg", calories: 180, protein: 5, fat: 2, sugar: 3, type: "Veg", condition: "None" },

{ name: "Grilled Chicken", image: "/images/grilled-chicken.jpg", calories: 200, protein: 25, fat: 6, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Boiled Eggs", image: "/images/boiled eggs.jpeg", calories: 140, protein: 12, fat: 6, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Fish Curry", image: "/images/fish curry.jpeg", calories: 220, protein: 20, fat: 8, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Grilled Salmon", image: "/images/grilled-salmon.avif", calories: 250, protein: 23, fat: 12, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Chicken Soup", image: "/images/Chicken-Soup.jpg", calories: 150, protein: 18, fat: 5, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Turkey Sandwich", image: "/images/turkey sandwich.jpg", calories: 200, protein: 18, fat: 6, sugar: 2, type: "Non-Veg", condition: "None" },
{ name: "Shrimp Stir Fry", image: "/images/shrimp-stir-fry.jpg", calories: 210, protein: 20, fat: 7, sugar: 1, type: "Non-Veg", condition: "None" },
{ name: "Egg White Omelette", image: "/images/egg white omelett.jpeg", calories: 100, protein: 10, fat: 3, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Grilled Mackerel", image: "/images/grilled-mackerel.webp", calories: 230, protein: 22, fat: 11, sugar: 0, type: "Non-Veg", condition: "None" },
{ name: "Tuna Salad", image: "/images/Tuna Salad.jpg", calories: 220, protein: 22, fat: 8, sugar: 0, type: "Non-Veg", condition: "None" },

];

const AllMeals = ({ userData }) => {
  const [mealType, setMealType] = useState("Veg");
  const navigate = useNavigate();

  const filteredMeals = allMeals.filter(
    (meal) =>
      meal.condition.toLowerCase() === (userData.medicalCondition || "None").toLowerCase() &&
      meal.type.toLowerCase() === mealType.toLowerCase()
  );

  const handleClick = (meal) => {
    navigate("/recipe-details", { state: { meal } });
  };

  return (
    <div className="dashboard-card">
      <h2>Meal Recommendations</h2>

      {/* Tabs */}
      <div
  className="meal-tabs"
  style={{
    
    display: "flex",
    justifyContent: "center", // center horizontally
    gap: "20px",              // space between buttons
    margin: "20px 0"          // optional top & bottom spacing
    
  }}
>
  <button
    onClick={() => setMealType("Veg")}
    style={{
      padding: "10px 20px",
      backgroundColor: mealType === "Veg" ? "#4CAF50" : "#9344a4ff", // green if active
      color: mealType === "Veg" ? "white" : "pink",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold"
    }}
  >
    Veg
  </button>

  <button
    onClick={() => setMealType("Non-Veg")}
    style={{
      padding: "10px 20px",
      backgroundColor: mealType === "Non-Veg" ? "#f44336" : "#9344a4ff", // red if active
      color: mealType === "Non-Veg" ? "white" : "pink",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold"
    }}
  >
    Non-Veg
  </button>
</div>


      <ul className="meal-list">
        {filteredMeals.length === 0 ? (
          <p>No {mealType} meals available for {userData.medicalCondition}</p>
        ) : (
          filteredMeals.map((meal, i) => (
            <li 
              key={i} 
              className="meal-item"
              style={{ cursor: "pointer" }}
              onClick={() => handleClick(meal)}
            >
              <img src={meal.image} alt={meal.name} className="meal-image" />
              <div>
                <strong>{meal.name}</strong>
                <p>
                  Calories: {meal.calories} kcal | Protein: {meal.protein} g | Fat: {meal.fat} g | Sugar: {meal.sugar} g
                </p>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
  
};

export default AllMeals;