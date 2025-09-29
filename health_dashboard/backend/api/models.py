import mongoengine as me 
from django.db import models
import random
from datetime import datetime
from mongoengine import Document, StringField, DateTimeField, IntField, FloatField, EmailField
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from django.http import JsonResponse
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth.hashers import make_password, check_password


class User(me.Document):
    username = me.StringField(required=True, unique=True)
    email = me.EmailField(required=True, unique=True)
    password = me.StringField()  # store hashed password
    contact = me.StringField()

    # Hash and save password
    def set_password(self, raw_password):
        self.password = make_password(raw_password)
        self.save()

    # Check password against hashed value
    def check_password(self, raw_password):
        return check_password(raw_password, self.password)




class OTP(me.Document):
    user = me.ReferenceField(User, required=True, reverse_delete_rule=me.CASCADE)
    otp_code = me.StringField(required=True)
    created_at = me.DateTimeField()
from django.db import models

class Meal(models.Model):
    MEAL_TYPE_CHOICES = [('Veg', 'Vegetarian'), ('Non-Veg', 'Non-Vegetarian')]
    CONDITION_CHOICES = [('Diabetes','Diabetes'), ('Hypertension','Hypertension'), ('Heart','Heart Disease'), ('None','None')]

    name = models.CharField(max_length=100)
    image = models.URLField()
    calories = models.IntegerField()
    protein = models.FloatField()
    fat = models.FloatField()
    sugar = models.FloatField()
    type = models.CharField(max_length=10, choices=MEAL_TYPE_CHOICES)
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES)

def __str__(self):
    return f"{self.name} ({self.type}, {self.condition})"
class Workout(me.Document):
    user_email = me.EmailField(required=True)
    name = me.StringField(required=True)
    type = me.StringField(choices=["Cardio", "Strength", "Flexibility"])
    duration = me.IntField()   # minutes
    calories = me.IntField()
    date = me.DateTimeField(required=True)
    notes = me.StringField()
    meta = {"collection": "workouts"}


class UserHealthData(Document):
    user_email = StringField(required=True, unique=True)
    weight = StringField()
    age = IntField()
    gender = StringField()
    medical = StringField()
    meal_preference = StringField()

    from django.http import JsonResponse
from .models import UserHealthData


class Weight(me.Document):
    date = me.DateField(required=True)
    weight = me.FloatField()

class Sleep(me.Document):
    user_email = me.EmailField(required=True)
    date = me.DateField(required=True)
    duration_minutes = me.IntField()
    quality = me.IntField()  # 1-5
    notes = me.StringField()
    meta = {'collection': 'sleep'}

# models.py
class Water(me.Document):
    user_email = me.EmailField(required=True)
    date = me.DateField(required=True)
    amount_ml = me.IntField(required=True)
    notes = me.StringField()
    meta = {'collection': 'water'}


class Medical(me.Document):
    date = me.DateField(required=True)
    systolic = me.IntField()
    diastolic = me.IntField()
    fasting_glucose = me.FloatField()
    heart_rate = me.IntField()
    spo2 = me.IntField()
    notes = me.StringField()

class Mood(me.Document):
    user_email = me.EmailField(required=True)
    date = me.DateField(required=True)
    score = me.IntField()  # 1-5
    note = me.StringField()
    meta = {'collection': 'mood'}


class SleepEntry(models.Model):
    user_email = models.EmailField()          # link to user
    date = models.DateField()
    duration_minutes = models.IntegerField()
    notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.user_email} - {self.date} - {self.duration_minutes} mins"
class SleepList(APIView):
    def get(self, request):
        user_email = request.GET.get('user_email')
        if not user_email:
            return Response({"error": "user_email is required"}, status=400)
        entries = SleepEntry.objects.filter(user_email=user_email).order_by('-date')
        serialized = [{"id": e.id, "date": e.date, "duration_minutes": e.duration_minutes, "notes": e.notes} for e in entries]
        return Response(serialized)
    