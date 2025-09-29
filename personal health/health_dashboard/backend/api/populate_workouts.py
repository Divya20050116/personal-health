import os
import django
import random
from datetime import date
from mongoengine import connect

# Setup Django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "health_dashboard.settings")
django.setup()

# Connect MongoDB
connect(host="mongodb://localhost:27017/health_dashboard_db")

from api.models import Workout

# Base workouts
base_workouts = [
    {
        "exercise_type": "Walking",
        "duration": 30,
        "calories_burned": 150,
        "type": "Cardio",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc6_Inojr1ipqfgS7G4NTaAQFaNXfNbdve5g&s",
        "date": date.today(),
        "conditions": ["Diabetes", "None"],  # ✅ make sure conditions exist
    },
    {
        "exercise_type": "Cycling",
        "duration": 25,
        "calories_burned": 200,
        "type": "Cardio",
        "image": "https://cdn-icons-png.flaticon.com/512/2933/2933183.png",
        "date": date.today(),
        "conditions": ["Diabetes", "Hypertension", "None"],
    },
    {
        "exercise_type": "Yoga",
        "duration": 40,
        "calories_burned": 100,
        "type": "Flexibility",
        "image": "https://cdn-icons-png.flaticon.com/512/3150/3150371.png",
        "date": date.today(),
        "conditions": ["Diabetes", "Heart", "None"],
    },
    {
        "exercise_type": "Weight Lifting",
        "duration": 20,
        "calories_burned": 120,
        "type": "Strength",
        "image": "https://cdn-icons-png.flaticon.com/512/3781/3781401.png",
        "date": date.today(),
        "conditions": ["Hypertension", "None"],
    },
]


conditions_list = ["Diabetes", "Hypertension", "Heart", "None"]

# Clear old workouts
Workout.objects.delete()

# Insert with conditions array
for workout in base_workouts:
    
    Workout(**workout).save()

print("Workouts inserted successfully with conditions!")
