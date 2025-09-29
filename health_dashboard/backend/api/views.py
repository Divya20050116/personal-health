# ------------------- Imports -------------------
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.core.mail import send_mail
from django.conf import settings
from datetime import datetime, timedelta
import random
import json
import requests
import base64
from api.models import Workout
from bson import ObjectId
from .models import UserHealthData, User
import traceback
from .models import User, OTP, UserHealthData, Workout, Meal, Weight, Sleep, Water, Medical, Mood
from .serializers import (
    WorkoutSerializer, MealSerializer, WeightSerializer,
    SleepSerializer, WaterSerializer, MedicalSerializer, MoodSerializer,
    UserSerializer
)

from .utils import send_email_otp, send_sms_otp
from .models import Meal 
from api.models import Workout

@api_view(['GET'])
def get_workouts(request):
    user_conditions = request.GET.getlist('condition')  # e.g. ["diabetes"]

    if not user_conditions:
        user_conditions = ["None"]

    # Capitalize first letter to match DB format
    normalized = [c.capitalize() for c in user_conditions]

    workouts = Workout.objects(conditions__in=normalized)

    data = []
    for w in workouts:
        doc = w.to_mongo().to_dict()
        doc['id'] = str(doc.pop('_id'))
        data.append(doc)

    return Response(data)

@api_view(['PATCH'])
def complete_workout(request, pk):
    try:
        workout = Workout.objects.get(id=ObjectId(pk))
        workout.completed = True
        workout.save()
        return Response({"message": "Workout marked as completed!"}, status=status.HTTP_200_OK)
    except Workout.DoesNotExist:
        return Response({"error": "Workout not found"}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
# ------------------- API Views -------------------






@api_view(['GET'])
def get_meals(request):
    condition = request.GET.get('condition', 'None')
    meal_type = request.GET.get('type', 'Veg')
    meals = Meal.objects.filter(condition__iexact=condition, type__iexact=meal_type)
    data = list(meals.values())  # convert queryset to list of dicts
    return Response(data)

@csrf_exempt
def recommendation_api(request):
    if request.method == "POST":
        data = json.loads(request.body.decode("utf-8"))
        weight = data.get("weight")
        age = data.get("age")
        gender = data.get("gender")
        medical = data.get("medical", [])

        recommendations = []

        if age and int(age) < 30:
            recommendations.append("Do 30 minutes of cardio daily.")
        else:
            recommendations.append("Do light walking and stretching exercises.")

        if weight and int(weight) > 80:
            recommendations.append("Include more salads and avoid junk food.")

        if gender == "female":
            recommendations.append("Include iron-rich foods in your diet.")

        if "diabetes" in medical:
            recommendations.append("Avoid sugary drinks and monitor blood sugar regularly.")

        return JsonResponse({"recommendations": recommendations})

# views.py
@api_view(['POST'])
def save_health_data(request):
    data = request.data
    print("DEBUG request.data:", data)

    email = data.get("email")
    weight = data.get("weight")
    age = data.get("age")
    gender = data.get("gender")
    medical = data.get("medicalCondition")
    meal_preference = data.get("mealPreference")

    if not email:
        return Response({"error": "Email is required"}, status=400)

    try:
        # Try to get existing record
        health_data = UserHealthData.objects(user_email=email).first()

        # If it doesn't exist, create new
        if not health_data:
            health_data = UserHealthData(user_email=email)

        # Update fields
        health_data.weight = weight
        health_data.age = age
        health_data.gender = gender
        health_data.medical = medical
        health_data.meal_preference = meal_preference

        # Save to MongoDB
        health_data.save()

        # Prepare response data
        response_data = {
            "email": health_data.user_email,
            "weight": health_data.weight,
            "age": health_data.age,
            "gender": health_data.gender,
            "medicalCondition": health_data.medical,
            "mealPreference": health_data.meal_preference
        }

        # Return success + saved data
        return Response({"success": "Health data saved!", "data": response_data}, status=200)

    except Exception as e:
        print("ERROR:", e)
        return Response({"error": str(e)}, status=500)

@api_view(['GET'])
def get_health_data(request):
    email = request.GET.get('email')
    if not email:
        return Response({"error": "Email is required"}, status=400)

    try:
        health_data = UserHealthData.objects(user_email=email).first()
        if not health_data:
            return Response({"error": "User data not found"}, status=404)

        # Return data as JSON
        return Response({
            "weight": health_data.weight,
            "age": health_data.age,
            "gender": health_data.gender,
            "medicalCondition": health_data.medical,
            "mealPreference": health_data.meal_preference,
        })

    except Exception as e:
        return Response({"error": str(e)}, status=500)


# ------------------- OTP APIs -------------------
@csrf_exempt
def send_otp(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"}, status=405)

    try:
        data = json.loads(request.body)
        email = data.get("email")
    except Exception:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    if not email:
        return JsonResponse({"error": "Email is required"}, status=400)

    user = User.objects(username=email).first()
    if not user:
        user = User(username=email, email=email, contact=email)
        user.save()

    otp_code = str(random.randint(100000, 999999))
    OTP.objects.create(user=user, otp_code=otp_code, created_at=datetime.now())

    try:
        send_mail(
            subject="Your OTP Code",
            message=f"Your OTP is {otp_code}",
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[email],
            fail_silently=False,
        )
        return JsonResponse({"message": "OTP sent successfully!"}, status=200)
    except Exception as e:
        return JsonResponse({"error": f"Failed to send email: {str(e)}"}, status=500)

@csrf_exempt
def verify_otp(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"}, status=405)

    try:
        data = json.loads(request.body)
        email = data.get("email")
        otp_code = data.get("otp_code")
    except:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    if not email or not otp_code:
        return JsonResponse({"error": "Identifier and OTP are required"}, status=400)

    user = User.objects(username=email).first()
    if not user:
        return JsonResponse({"error": "User not found"}, status=404)

    otp_entry = OTP.objects(user=user, otp_code=otp_code).order_by('-created_at').first()
    if not otp_entry:
        return JsonResponse({"error": "Invalid OTP"}, status=400)

    if datetime.now() > otp_entry.created_at + timedelta(minutes=5):
        return JsonResponse({"error": "OTP expired"}, status=400)

    return JsonResponse({"message": "OTP verified successfully!"})
# ---------------- Login ----------------
@api_view(['POST'])
def login_user(request):
    email = request.data.get("email")
    password = request.data.get("password")

    user = User.objects(email=email).first()
    if not user:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

    if not user.check_password(password):
        return Response({"error": "Invalid password"}, status=status.HTTP_400_BAD_REQUEST)

    return Response({"message": "Login successful", "user_id": str(user.id)})

# ---------------- Forgot Password - Send OTP ----------------
@api_view(['POST'])
def forgot_password_send_otp(request):
    email = request.data.get("email")
    user = User.objects(email=email).first()
    if not user:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

    otp_code = str(random.randint(100000, 999999))
    OTP.objects(user=user).update_one(
        set__otp_code=otp_code,
        set__created_at=datetime.now(),
        upsert=True
    )

    send_mail(
        subject="Password Reset OTP",
        message=f"Your OTP is {otp_code}",
        from_email=settings.EMAIL_HOST_USER,
        recipient_list=[email],
        fail_silently=False,
    )
    return Response({"message": "OTP sent for password reset"})

# ---------------- Forgot Password - Reset ----------------
@api_view(['POST'])
def reset_password(request):
    email = request.data.get("email")
    otp_code = request.data.get("otp_code")
    new_password = request.data.get("new_password")

    user = User.objects(email=email).first()
    if not user:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

    otp_entry = OTP.objects(user=user, otp_code=otp_code).order_by('-created_at').first()
    if not otp_entry:
        return Response({"error": "Invalid OTP"}, status=status.HTTP_400_BAD_REQUEST)

    if datetime.now() > otp_entry.created_at + timedelta(minutes=5):
        return Response({"error": "OTP expired"}, status=status.HTTP_400_BAD_REQUEST)

    user.set_password(new_password)
    user.save() 

    return Response({"message": "Password reset successful"})


# @api_view(["POST"])
# def send_otp(request):
#     email = request.data.get("email")
#     raw_password = request.data.get("password")

#     if not email or not raw_password:
#         return Response({"error": "Email and password required"}, status=400)

#     # Check if user already exists
#     user = User.objects(email=email).first()
#     if not user:
#         user = User(email=email, contact=email, username=email)
#         user.set_password(raw_password)   # ✅ save hashed password
#         user.save()
#     else:
#         # If user exists but no password, update it
#         if not user.password:
#             user.set_password(raw_password)
#             user.save()

#     # Now handle OTP sending...
#     otp = "123456"  # demo
#     request.session["otp"] = otp
#     return Response({"message": "OTP sent to email (mocked)", "otp": otp})




@api_view(['POST'])
def login_user(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response({"error": "Email and password are required"}, status=400)

    user = User.objects(email=email).first()
    if not user:
        return Response({"error": "User not found"}, status=404)

    # ✅ Check hashed password
    if not user.check_password(password):
        return Response({"error": "Invalid password"}, status=400)

    return Response({"message": "Login successful", "user_id": str(user.id)})


@api_view(['GET'])
def get_sleep_data(request):
    email = request.GET.get('email')
    sleep_entries = Sleep.objects(user_email=email)
    return Response([entry.to_mongo().to_dict() for entry in sleep_entries])



# ------------------- API Root -------------------
class ApiRoot(APIView):
    def get(self, request):
        return Response({
            "workouts": "/api/workouts/",
            "meals": "/api/meals/",
            "weights": "/api/weights/",
            "sleep": "/api/sleep/",
            "water": "/api/water/",
            "medical": "/api/medical/",
            "mood": "/api/mood/",
        })

# ------------------- Helpers -------------------
def doc_to_dict(doc):
    data = doc.to_mongo().to_dict()
    data["id"] = str(data.pop("_id"))
    for k, v in list(data.items()):
        from datetime import date, datetime
        if isinstance(v, (date, datetime)):
            data[k] = v.isoformat()
    return data

def list_create(request, Model, Serializer):
    if request.method == "GET":
        docs = Model.objects.order_by('-date')
        return Response([doc_to_dict(d) for d in docs])
    elif request.method == "POST":
        serializer = Serializer(data=request.data)
        if serializer.is_valid():
            obj = serializer.create(serializer.validated_data)
            return Response(doc_to_dict(obj), status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

def r_ud(request, pk, Model, Serializer):
    try:
        obj = Model.objects.get(id=ObjectId(pk))
    except Exception:
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == "GET":
        return Response(doc_to_dict(obj))

    if request.method in ("PUT", "PATCH"):
        partial = (request.method == "PATCH")
        serializer = Serializer(data=request.data)
        if serializer.is_valid():
            for k, v in serializer.validated_data.items():
                setattr(obj, k, v)
            obj.save()
            return Response(doc_to_dict(obj))
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == "DELETE":
        obj.delete()
        return Response({"deleted": True})

# ------------------- CRUD Views -------------------
class WorkoutListCreate(APIView):
    def get(self, request):
        user_email = request.query_params.get("user_email")
        if not user_email:
            return Response({"error": "user_email is required"}, status=400)
        workouts = Workout.objects(user_email=user_email).order_by("-date")
        return Response([doc_to_dict(w) for w in workouts])

    def post(self, request):
        serializer = WorkoutSerializer(data=request.data)
        if serializer.is_valid():
            workout = serializer.create(serializer.validated_data)
            return Response(doc_to_dict(workout), status=201)
        return Response(serializer.errors, status=400)


class WorkoutDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Workout, WorkoutSerializer)
    def put(self, request, pk): return r_ud(request, pk, Workout, WorkoutSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Workout, WorkoutSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Workout, WorkoutSerializer)

class MealListCreate(APIView):
    def get(self, request): return list_create(request, Meal, MealSerializer)
    def post(self, request): return list_create(request, Meal, MealSerializer)

class MealDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Meal, MealSerializer)
    def put(self, request, pk): return r_ud(request, pk, Meal, MealSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Meal, MealSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Meal, MealSerializer)

class WeightListCreate(APIView):
    def get(self, request): return list_create(request, Weight, WeightSerializer)
    def post(self, request): return list_create(request, Weight, WeightSerializer)

class WeightDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Weight, WeightSerializer)
    def put(self, request, pk): return r_ud(request, pk, Weight, WeightSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Weight, WeightSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Weight, WeightSerializer)

class SleepListCreate(APIView):
    def get(self, request):
        user_email = request.query_params.get("user_email")
        if not user_email:
            return Response({"error": "user_email is required"}, status=400)
        sleeps = Sleep.objects(user_email=user_email).order_by('-date')
        return Response([doc_to_dict(s) for s in sleeps])

    def post(self, request):
        serializer = SleepSerializer(data=request.data)
        if serializer.is_valid():
            sleep = serializer.create(serializer.validated_data)
            return Response(doc_to_dict(sleep), status=201)
        return Response(serializer.errors, status=400)



class SleepDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Sleep, SleepSerializer)
    def put(self, request, pk): return r_ud(request, pk, Sleep, SleepSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Sleep, SleepSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Sleep, SleepSerializer)

# views.py
class WaterListCreate(APIView):
    def get(self, request):
        user_email = request.query_params.get("user_email")
        if not user_email:
            return Response({"error": "user_email is required"}, status=400)
        waters = Water.objects(user_email=user_email).order_by('-date')
        return Response([doc_to_dict(w) for w in waters])

    def post(self, request):
        serializer = WaterSerializer(data=request.data)
        if serializer.is_valid():
            water = serializer.create(serializer.validated_data)
            return Response(doc_to_dict(water), status=201)
        return Response(serializer.errors, status=400)


class WaterDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Water, WaterSerializer)
    def put(self, request, pk): return r_ud(request, pk, Water, WaterSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Water, WaterSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Water, WaterSerializer)


class MedicalListCreate(APIView):
    def get(self, request): return list_create(request, Medical, MedicalSerializer)
    def post(self, request): return list_create(request, Medical, MedicalSerializer)

class MedicalDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Medical, MedicalSerializer)
    def put(self, request, pk): return r_ud(request, pk, Medical, MedicalSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Medical, MedicalSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Medical, MedicalSerializer)

class MoodListCreate(APIView):
    def get(self, request):
        user_email = request.query_params.get("user_email")
        if not user_email:
            return Response({"error": "user_email is required"}, status=400)
        moods = Mood.objects(user_email=user_email).order_by("-date")
        return Response([doc_to_dict(m) for m in moods])

    def post(self, request):
        serializer = MoodSerializer(data=request.data)
        if serializer.is_valid():
            mood = serializer.create(serializer.validated_data)
            return Response(doc_to_dict(mood), status=201)
        return Response(serializer.errors, status=400)

class MoodDetail(APIView):
    def get(self, request, pk): return r_ud(request, pk, Mood, MoodSerializer)
    def put(self, request, pk): return r_ud(request, pk, Mood, MoodSerializer)
    def patch(self, request, pk): return r_ud(request, pk, Mood, MoodSerializer)
    def delete(self, request, pk): return r_ud(request, pk, Mood, MoodSerializer)