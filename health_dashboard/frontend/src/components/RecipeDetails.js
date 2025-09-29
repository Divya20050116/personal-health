import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Dashboard.css";

const RecipeDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { meal } = location.state || {};

  if (!meal) {
    return (
      <div className="dashboard-card">
        <h2>No Recipe Selected</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  // Map meal names to full recipes with ingredients and instructions
  const recipes = {
    "Veggie Salad": {
      ingredients: [
        "1 cup lettuce, chopped",
        "1 tomato, diced",
        "1/2 cucumber, sliced",
        "1 tbsp olive oil",
        "Salt and pepper to taste"
      ],
      instructions: "Mix all ingredients in a bowl. Drizzle with olive oil and season with salt and pepper. Serve fresh."
    },
    "Grilled Tofu": {
      ingredients: [
        "200g tofu, sliced",
        "1 tsp olive oil",
        "1/2 tsp paprika",
        "1/2 tsp garlic powder",
        "Salt to taste"
      ],
      instructions: "Marinate tofu with spices and olive oil. Grill for 10 minutes on each side until golden."
    },
    "Oatmeal Bowl": {
      ingredients: [
        "1/2 cup oats",
        "1 cup milk or water",
        "1/4 cup chopped fruits",
        "1 tbsp nuts"
      ],
      instructions: "Cook oats in milk or water until soft. Top with fruits and nuts."
    },
    "Vegetable Soup": {
      ingredients: [
        "1 carrot, chopped",
        "1 celery stalk, chopped",
        "1 tomato, chopped",
        "2 cups vegetable broth",
        "Salt, pepper, herbs to taste"
      ],
      instructions: "Boil all vegetables in broth until tender. Season with salt, pepper, and herbs."
    },
    "Chickpea Curry": {
      ingredients: [
        "1 cup chickpeas, soaked",
        "1 onion, chopped",
        "2 tomatoes, chopped",
        "1 tsp cumin, 1 tsp turmeric, 1 tsp coriander",
        "Salt to taste"
      ],
      instructions: "Cook chickpeas until soft. Sauté onion and tomatoes with spices, then add chickpeas. Simmer 10 min."
    },
    "Quinoa Salad": {
      ingredients: [
        "1 cup cooked quinoa",
        "1/2 cup chopped vegetables (cucumber, bell pepper, carrot)",
        "1 tbsp lemon juice",
        "Salt and pepper to taste"
      ],
      instructions: "Mix all ingredients in a bowl. Serve chilled."
    },
    "Steamed Broccoli": {
      ingredients: [
        "1 cup broccoli florets",
        "Salt and pepper to taste"
      ],
      instructions: "Steam broccoli for 5-7 minutes. Season with salt and pepper. Serve hot."
    },
    "Paneer Stir Fry": {
      ingredients: [
        "200g paneer, cubed",
        "1 bell pepper, sliced",
        "1 onion, sliced",
        "1 tsp soy sauce",
        "1/2 tsp chili flakes"
      ],
      instructions: "Stir fry vegetables in oil. Add paneer and sauces. Cook 5-7 min until done."
    },
    
  "Lentil Soup": {
    ingredients: ["1 cup lentils", "1 carrot", "1 onion", "2 cups vegetable broth", "Salt & herbs"],
    instructions: "Cook lentils in broth with vegetables until tender."
  },
  "Spinach Wrap": {
    ingredients: ["1 whole wheat wrap", "1 cup spinach", "1/2 cup veggies", "1 tbsp hummus"],
    instructions: "Fill wrap with spinach, veggies & hummus. Roll & serve."
  },
   "Grilled Chicken": {
    ingredients: ["200g chicken breast", "1 tsp olive oil", "Salt & pepper"],
    instructions: "Grill chicken 10-12 min each side until cooked."
  },
  "Fish Curry": {
    ingredients: ["200g fish", "1 onion", "2 tomatoes", "Spices as needed"],
    instructions: "Cook fish in sautéed onion, tomato & spices until done."
  },
  "Boiled Egg": {
    ingredients: ["2 eggs", "Salt"],
    instructions: "Boil eggs 7-10 min. Peel & serve."
  },
  "Chicken Salad": {
    ingredients: ["100g cooked chicken", "1 cup lettuce", "1 tomato", "1 tbsp olive oil"],
    instructions: "Mix chicken & vegetables. Drizzle with olive oil."
  },
  "Turkey Sandwich": {
    ingredients: ["2 slices bread", "50g turkey", "Lettuce & tomato", "1 tsp mayo"],
    instructions: "Assemble ingredients between bread slices."
  },
  "Grilled Salmon": {
    ingredients: ["200g salmon", "1 tsp olive oil", "Salt & pepper"],
    instructions: "Grill salmon 10 min each side until cooked."
  },
  "Egg White Omelette": {
    ingredients: ["3 egg whites", "1/2 onion", "1/2 tomato", "Salt & pepper"],
    instructions: "Cook egg whites with vegetables. Serve hot."
  },
  "Shrimp Stir Fry": {
    ingredients: ["200g shrimp", "1 bell pepper", "1 onion", "1 tsp soy sauce"],
    instructions: "Stir fry vegetables & shrimp 5-7 min."
  },
  "Chicken Soup": {
    ingredients: ["100g chicken", "1 carrot", "1 celery stalk", "2 cups broth", "Salt & pepper"],
    instructions: "Boil chicken & vegetables in broth. Serve hot."
  },
  "Grilled Mackerel": {
    ingredients: ["200g mackerel", "1 tsp olive oil", "Salt & pepper"],
    instructions: "Grill fish until cooked through."
  },

  // ------------------- Hypertension -------------------
  "Cucumber Salad": {
    ingredients: ["1 cucumber", "1 tsp lemon juice", "Salt & pepper"],
    instructions: "Mix ingredients. Serve fresh."
  },
  "Boiled Sweet Potato": {
    ingredients: ["1 sweet potato", "Salt to taste"],
    instructions: "Boil until soft. Serve warm."
  },
  "Steamed Veggies": {
    ingredients: ["1 cup assorted vegetables", "Salt & pepper"],
    instructions: "Steam vegetables 5-7 min."
  },
  "Tomato Soup": {
    ingredients: ["2 tomatoes", "1 cup vegetable broth", "Salt & herbs"],
    instructions: "Boil tomatoes in broth & blend. Serve hot."
  },
  "Quinoa Bowl": {
    ingredients: ["1 cup cooked quinoa", "1/2 cup vegetables", "1 tsp olive oil", "Salt & pepper"],
    instructions: "Mix all ingredients. Serve chilled."
  },
  "Vegetable Stir Fry": {
    ingredients: ["1 cup mixed vegetables", "1 tsp soy sauce", "Salt & pepper"],
    instructions: "Stir fry vegetables 5-7 min. Serve hot."
  },
  "Lentil Salad": {
    ingredients: ["1 cup cooked lentils", "1/2 cup chopped vegetables", "1 tbsp olive oil", "Salt & pepper"],
    instructions: "Mix all ingredients. Serve chilled."
  },
  "Steamed Spinach": {
    ingredients: ["1 cup spinach", "Salt & pepper"],
    instructions: "Steam 3-5 min. Serve warm."
  },
  "Veg Wrap": {
    ingredients: ["1 wrap", "1 cup veggies", "1 tbsp hummus"],
    instructions: "Fill wrap with vegetables & hummus. Roll & serve."
  },
  "Chickpea Salad": {
    ingredients: ["1 cup chickpeas", "1/2 cup chopped vegetables", "1 tbsp olive oil", "Salt & pepper"],
    instructions: "Mix all ingredients. Serve fresh."
  },

  // ------------------- Heart -------------------
  "Oatmeal Porridge": {
    ingredients: ["1/2 cup oats", "1 cup milk", "1 tbsp honey", "Fruits to garnish"],
    instructions: "Cook oats in milk. Top with honey & fruits."
  },
  "Vegetable Juice": {
    ingredients: ["1 carrot", "1 tomato", "1 cucumber"],
    instructions: "Blend vegetables. Serve fresh."
  },
  "Brown Rice Salad": {
    ingredients: ["1 cup cooked brown rice", "1/2 cup vegetables", "1 tbsp olive oil", "Salt & pepper"],
    instructions: "Mix rice & vegetables. Serve chilled."
  },
  "Spinach Salad": {
    ingredients: ["1 cup spinach", "1/2 cup chopped vegetables", "1 tbsp lemon juice", "Salt & pepper"],
    instructions: "Mix all ingredients. Serve fresh."
  },

  // ------------------- None / General -------------------
  "Fruit Salad": {
    ingredients: ["1 cup mixed fruits", "1 tsp honey"],
    instructions: "Mix fruits & drizzle honey. Serve fresh."
  },
  "Veg Sandwich": {
    ingredients: ["2 slices bread", "1 cup vegetables", "1 tsp butter"],
    instructions: "Assemble veggies between bread slices."
  },
  "Oatmeal": {
    ingredients: ["1/2 cup oats", "1 cup milk", "1 tbsp nuts"],
    instructions: "Cook oats in milk. Top with nuts & serve."
  },
  "Paneer Tikka": {
    ingredients: ["200g paneer", "1 tsp yogurt", "1/2 tsp spices"],
    instructions: "Marinate paneer & grill until golden."
  },
  "Veg Soup": {
    ingredients: ["1 cup mixed vegetables", "2 cups vegetable broth", "Salt & herbs"],
    instructions: "Boil vegetables in broth. Serve hot."
  },
  
  "Tuna Salad": {
    ingredients: ["100g tuna", "1 cup lettuce", "1 tomato", "1 tbsp olive oil"],
    instructions: "Mix tuna & vegetables. Serve fresh."
  }
    // Add more meals here following the same pattern
  };

  const recipe = recipes[meal.name];

  return (
    <div className="dashboard-card">
      <h2>{meal.name}</h2>
      <img src={meal.image} alt={meal.name} className="meal-image" />

      <p><strong>Calories:</strong> {meal.calories} kcal</p>
      <p><strong>Protein:</strong> {meal.protein} g</p>
      <p><strong>Fat:</strong> {meal.fat} g</p>
      <p><strong>Sugar:</strong> {meal.sugar} g</p>

      {recipe ? (
        <div>
          <h3>Ingredients:</h3>
          <ul>
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Instructions:</h3>
          <p>{recipe.instructions}</p>
        </div>
      ) : (
        <p>No detailed recipe available.</p>
      )}

      <button onClick={() => navigate(-1)}
         style={{
    color: "#fff8ff",
    cursor: "pointer",
    backgroundColor: "#84236a",
    border: "none",       // remove border
    outline: "none",      // remove focus outline
    boxShadow: "none",    // remove black shadow
    padding: "10px 20px",
    borderRadius: "6px",
    fontSize: "16px",
  }} >⬅ Back</button>
    </div>
  );
};

export default RecipeDetails;
