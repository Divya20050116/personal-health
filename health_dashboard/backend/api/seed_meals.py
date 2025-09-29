# api/seed_meals.py
from api.models import Meal

all_meals = [
    # ------------------- Diabetes -------------------
    # Vegetarian
    { "name": "Veggie Salad", "image": "/images/veggie salad.jpeg", "calories": 120, "protein": 5, "fat": 2, "sugar": 3, "type": "Veg", "condition": "Diabetes" },
    { "name": "Grilled Tofu", "image": "/images/grilled-tofu.jpg", "calories": 150, "protein": 12, "fat": 6, "sugar": 2, "type": "Veg", "condition": "Diabetes" },
    { "name": "Oatmeal Bowl", "image": "/images/oatsbowl.avif", "calories": 180, "protein": 6, "fat": 3, "sugar": 4, "type": "Veg", "condition": "Diabetes" },
    { "name": "Vegetable Soup", "image": "/images/vegg soup.jpg", "calories": 90, "protein": 3, "fat": 1, "sugar": 2, "type": "Veg", "condition": "Diabetes" },
    { "name": "Chickpea Curry", "image": "/images/chickpea-curry.jpg", "calories": 200, "protein": 10, "fat": 5, "sugar": 3, "type": "Veg", "condition": "Diabetes" },
    { "name": "Quinoa Salad", "image": "/images/quinoa salad.jpeg", "calories": 160, "protein": 7, "fat": 4, "sugar": 2, "type": "Veg", "condition": "Diabetes" },
    { "name": "Steamed Broccoli", "image": "/images/steam broccoli.jpeg", "calories": 50, "protein": 4, "fat": 0, "sugar": 1, "type": "Veg", "condition": "Diabetes" },
    { "name": "Paneer Stir Fry", "image": "/images/panner stir fry.jpg", "calories": 220, "protein": 15, "fat": 10, "sugar": 2, "type": "Veg", "condition": "Diabetes" },
    { "name": "Lentil Soup", "image": "/images/lentil soup.jpg", "calories": 180, "protein": 9, "fat": 3, "sugar": 2, "type": "Veg", "condition": "Diabetes" },
    { "name": "Spinach Wrap", "image": "/images/spinach-wrap.jpg", "calories": 140, "protein": 6, "fat": 3, "sugar": 1, "type": "Veg", "condition": "Diabetes" },

    # Non-Vegetarian
    { "name": "Grilled Chicken", "image": "/images/grilled-chicken.jpg", "calories": 200, "protein": 25, "fat": 6, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Fish Curry", "image": "/images/fish curry.jpeg", "calories": 220, "protein": 20, "fat": 8, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Boiled Egg", "image": "/images/boiled eggs.jpeg", "calories": 70, "protein": 6, "fat": 5, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Chicken Salad", "image": "/images/chicken salad.jpeg", "calories": 180, "protein": 22, "fat": 5, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Turkey Sandwich", "image": "/images/turkey sandwich.jpg", "calories": 200, "protein": 18, "fat": 6, "sugar": 2, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Grilled Salmon", "image": "/images/grilled-salmon.avif", "calories": 250, "protein": 23, "fat": 12, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Egg White Omelette", "image": "/images/egg white omelett.jpeg", "calories": 100, "protein": 10, "fat": 3, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Shrimp Stir Fry", "image": "/images/shrimp-stir-fry.jpg", "calories": 210, "protein": 20, "fat": 7, "sugar": 1, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Chicken Soup", "image": "/images/Chicken-Soup.jpg", "calories": 150, "protein": 18, "fat": 4, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },
    { "name": "Grilled Mackerel", "image": "/images/grilled-mackerel.webp", "calories": 230, "protein": 22, "fat": 11, "sugar": 0, "type": "Non-Veg", "condition": "Diabetes" },

    # ------------------- Hypertension -------------------
    { "name": "Cucumber Salad", "image": "/images/steam broccoli.jpeg", "calories": 80, "protein": 2, "fat": 1, "sugar": 2, "type": "Veg", "condition": "Hypertension" },
    { "name": "Grilled Chicken Breast", "image": "/images/grilled-chicken.jpg", "calories": 200, "protein": 25, "fat": 6, "sugar": 0, "type": "Non-Veg", "condition": "Hypertension" },

    # ------------------- Heart Disease -------------------
    { "name": "Oatmeal Porridge", "image": "https://via.placeholder.com/80", "calories": 150, "protein": 5, "fat": 2, "sugar": 3, "type": "Veg", "condition": "Heart" },
    { "name": "Grilled Salmon", "image": "https://via.placeholder.com/80", "calories": 250, "protein": 23, "fat": 12, "sugar": 0, "type": "Non-Veg", "condition": "Heart" },

    # ------------------- None (General) -------------------
    { "name": "Fruit Salad", "image": "https://via.placeholder.com/80", "calories": 100, "protein": 2, "fat": 0, "sugar": 12, "type": "Veg", "condition": "None" },
    { "name": "Grilled Chicken", "image": "https://via.placeholder.com/80", "calories": 200, "protein": 25, "fat": 6, "sugar": 0, "type": "Non-Veg", "condition": "None" },
]

# clear existing meals first (optional)
Meal.objects.delete()

for m in all_meals:
    Meal(**m).save()

print("✅ Meals seeded into MongoDB")
