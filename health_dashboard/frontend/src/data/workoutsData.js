const allWorkouts = [
  { name: "Brisk Walking", duration: 30, calories: 150, type: "Cardio", condition: "Diabetes", image: "/images/brick walking.jpeg" },
  { name: "Cycling", duration: 25, calories: 200, type: "Cardio", condition: "Diabetes", image: "/images/cycling.jpeg" },
  { name: "Swimming", duration: 30, calories: 250, type: "Cardio", condition: "Diabetes", image: "/images/swimming.avif" },
  { name: "Seated Marching", duration: 20, calories: 80, type: "Cardio", condition: "Diabetes", image: "/images/Seated Marching.jpg" },
  { name: "Elliptical Trainer", duration: 25, calories: 180, type: "Cardio", condition: "Diabetes", image: "/images/Elliptical Trainer.jpg" },

  // Strength (5)
  { name: "Resistance Band Exercises", duration: 20, calories: 120, type: "Strength", condition: "Diabetes", image: "/images/resistanceband.avif" },
  { name: "Bodyweight Squats", duration: 15, calories: 110, type: "Strength", condition: "Diabetes", image: "/images/Sit-ups.jpg" },
  { name: "Wall Push-ups", duration: 15, calories: 90, type: "Strength", condition: "Diabetes", image: "/images/Wall Push-ups.jpg" },
  { name: "Dumbbell Rows", duration: 20, calories: 130, type: "Strength", condition: "Diabetes", image: "/images/Dumbbell Rows.jpg" },
  { name: "Leg Raises", duration: 15, calories: 100, type: "Strength", condition: "Diabetes", image: "/images/Leg Raises.jpg" },

  // Flexibility (5)
  { name: "Light Yoga", duration: 40, calories: 100, type: "Flexibility", condition: "Diabetes", image: "/images/light yoga.webp" },
  { name: "Tai Chi", duration: 35, calories: 90, type: "Flexibility", condition: "Diabetes", image: "/images/Tai Chi.jpg" },
  { name: "Seated Forward Bend", duration: 15, calories: 50, type: "Flexibility", condition: "Diabetes", image: "/images/Seated Forward Bend.jpeg" },
  { name: "Cat-Cow Stretch", duration: 10, calories: 40, type: "Flexibility", condition: "Diabetes", image: "/images/Cat-Cow Stretch.webp" },
  { name: "Hamstring Stretch", duration: 15, calories: 50, type: "Flexibility", condition: "Diabetes", image: "/images/Hamstring Stretch.jpg" },

  // ---------------- Hypertension ----------------
  // Cardio (5)
  { name: "Walking", duration: 30, calories: 140, type: "Cardio", condition: "Hypertension", image: "/images/brick walking.jpeg.jpg" },
  { name: "Stationary Cycling", duration: 25, calories: 180, type: "Cardio", condition: "Hypertension", image: "/images/cycling.jpeg" },
  { name: "Rowing Machine", duration: 20, calories: 170, type: "Cardio", condition: "Hypertension", image: "/images/Rowing Machine.jpg" },
  { name: "Swimming", duration: 25, calories: 220, type: "Cardio", condition: "Hypertension", image: "/images/swimming.avif" },
  { name: "Low-impact Aerobics", duration: 30, calories: 200, type: "Cardio", condition: "Hypertension", image: "/images/Low-impact Aerobics.jpg" },

  // Strength (5)
  { name: "Resistance Bands", duration: 20, calories: 120, type: "Strength", condition: "Hypertension", image: "/images/resistanceband.avif" },
  { name: "Light Dumbbell Press", duration: 20, calories: 100, type: "Strength", condition: "Hypertension", image: "/images/Light Dumbbell Press.jpg" },
  { name: "Wall Sits", duration: 15, calories: 90, type: "Strength", condition: "Hypertension", image: "/images/Wall Sits.jpg" },
  { name: "Step-ups", duration: 15, calories: 120, type: "Strength", condition: "Hypertension", image: "/images/Step-ups.jpg" },
  { name: "Glute Bridges", duration: 15, calories: 110, type: "Strength", condition: "Hypertension", image: "/images/Glute Bridges.jpg" },

  // Flexibility (5)
  { name: "Yoga Stretching", duration: 35, calories: 80, type: "Flexibility", condition: "Hypertension", image: "/images/Yoga Stretching.webp" },
  { name: "Pilates", duration: 40, calories: 100, type: "Flexibility", condition: "Hypertension", image: "/images/Pilates.jpg" },
  { name: "Chair Yoga", duration: 25, calories: 70, type: "Flexibility", condition: "Hypertension", image: "/images/Chair Yoga.jpg" },
  { name: "Neck Stretches", duration: 10, calories: 30, type: "Flexibility", condition: "Hypertension", image: "/images/Neck Stretches.jpg" },
  { name: "Shoulder Rolls", duration: 10, calories: 25, type: "Flexibility", condition: "Hypertension", image: "/images/Shoulder Rolls.jpg" },

  // ---------------- Heart Conditions ----------------
  // Cardio (5)
  { name: "Brisk Walking", duration: 30, calories: 160, type: "Cardio", condition: "Heart", image: "/images/brick walking.jpeg" },
  { name: "Light Jog", duration: 20, calories: 180, type: "Cardio", condition: "Heart", image: "/images/Light Jog.jpg" },
  { name: "Elliptical Machine", duration: 20, calories: 170, type: "Cardio", condition: "Heart", image: "/images/Elliptical Trainer.jpg" },
  { name: "Swimming", duration: 30, calories: 220, type: "Cardio", condition: "Heart", image: "/images/swimming.avif" },
  { name: "Rowing Machine", duration: 20, calories: 160, type: "Cardio", condition: "Heart", image: "/images/Rowing Machine.jpg.jpg" },

  // Strength (5)
  { name: "Resistance Training", duration: 25, calories: 150, type: "Strength", condition: "Heart", image: "/images/resistanceband.avif" },
  { name: "Light Dumbbell Lifts", duration: 15, calories: 100, type: "Strength", condition: "Heart", image: "/images/Light Dumbbell Press.jpg" },
  { name: "Leg Extensions", duration: 15, calories: 90, type: "Strength", condition: "Heart", image: "/images/Leg Extensions.jpg" },
  { name: "Seated Rows", duration: 20, calories: 120, type: "Strength", condition: "Heart", image: "/images/Seated Rows.jpg" },
  { name: "Modified Push-ups", duration: 15, calories: 100, type: "Strength", condition: "Heart", image: "/images/Modified Push-ups.jpg" },

  // Flexibility (5)
  { name: "Yoga", duration: 40, calories: 90, type: "Flexibility", condition: "Heart", image: "/images/Yoga.jpeg" },
  { name: "Stretching Routine", duration: 20, calories: 60, type: "Flexibility", condition: "Heart", image: "/images/Stretching Routine.jpg" },
  { name: "Chest Opener Stretch", duration: 10, calories: 30, type: "Flexibility", condition: "Heart", image: "/images/Chest Opener Stretch.jpg" },
  { name: "Hamstring Stretch", duration: 15, calories: 50, type: "Flexibility", condition: "Heart", image: "/images/Hamstring Stretch.jpg" },
  { name: "Shoulder Stretch", duration: 10, calories: 25, type: "Flexibility", condition: "Heart", image: "/images/Shoulder Stretch.jpeg" },

  // ---------------- General (No Condition) ----------------
  // Cardio (5)
  { name: "Jogging", duration: 30, calories: 200, type: "Cardio", condition: "None", image: "/images/Light Jog.jpg" },
  { name: "Cycling", duration: 25, calories: 180, type: "Cardio", condition: "None", image: "/images/cycling.jpeg" },
  { name: "Jump Rope", duration: 15, calories: 180, type: "Cardio", condition: "None", image: "/images/Jump Rope.jpg" },
  { name: "Rowing", duration: 20, calories: 170, type: "Cardio", condition: "None", image: "/images/Rowing.jpg" },
  { name: "Swimming", duration: 30, calories: 230, type: "Cardio", condition: "None", image: "/images/swimming.avif" },

  // Strength (5)
  { name: "Push-ups", duration: 15, calories: 100, type: "Strength", condition: "None", image: "/images/Push-ups.jpg" },
  { name: "Sit-ups", duration: 15, calories: 80, type: "Strength", condition: "None", image: "/images/Sit-ups.jpg" },
  { name: "Plank Hold", duration: 5, calories: 50, type: "Strength", condition: "None", image: "/images/Plank Hold.jpg" },
  { name: "Lunges", duration: 15, calories: 120, type: "Strength", condition: "None", image: "/images/Lunges.jpg" },
  { name: "Dumbbell Curls", duration: 15, calories: 90, type: "Strength", condition: "None", image: "/images/Dumbbell Curls.jpg" },

  // Flexibility (5)
  { name: "Yoga Flow", duration: 30, calories: 120, type: "Flexibility", condition: "None", image: "/images/Yoga Flow.webp" },
  { name: "Stretch & Relax", duration: 20, calories: 60, type: "Flexibility", condition: "None", image: "/images/Stretch & Relax.jpg" },
  { name: "Cat-Cow Pose", duration: 10, calories: 40, type: "Flexibility", condition: "None", image: "/images/Cat-Cow Stretch.webp" },
  { name: "Child's Pose", duration: 10, calories: 30, type: "Flexibility", condition: "None", image: "/images/Child's Pose.jpg" },
  { name: "Shoulder Stretch", duration: 10, calories: 25, type: "Flexibility", condition: "None", image: "/images/Shoulder Stretch.jpeg" }
];
export default allWorkouts;