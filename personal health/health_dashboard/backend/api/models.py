import mongoengine as me 
from django.db import models
import random
from datetime import datetime
from mongoengine import Document, StringField, DateTimeField, IntField, FloatField, EmailField
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from django.http import JsonResponse
class User(me.Document):
    username = me.StringField(required=True, unique=True)
    email = me.EmailField(required=True, unique=True)
    password = me.StringField()  # store hashed password if needed
    contact = StringField()  

    def set_password(self, raw_password):
        self.password = make_password(raw_password)
        self.save()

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
    date = me.DateField()  # optional, you can set it when inserting
    exercise_type = me.StringField()
    duration = me.IntField()
    calories_burned = me.IntField()
    notes = me.StringField()
    type = me.StringField()       # Cardio, Strength, Flexibility
    conditions = me.ListField(me.StringField(choices=["Diabetes", "Hypertension", "Heart", "None"]))
    image = me.StringField()      # URL to workout image



class UserHealthData(models.Model):
    user_id = models.CharField(max_length=100)
    gender = models.CharField(max_length=10, blank=True, null=True)  # "male" / "female"
    workout = models.TextField(blank=True, null=True)
    meal = models.TextField(blank=True, null=True)
    sleep = models.TextField(blank=True, null=True)
    water = models.TextField(blank=True, null=True)
    mood = models.TextField(blank=True, null=True)
    medical = models.TextField(blank=True, null=True)   # e.g. "diabetes, bp"
    weight = models.FloatField(blank=True, null=True)   # numeric weight
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"HealthData({self.user_id})"

    from django.http import JsonResponse
from .models import UserHealthData


class Weight(me.Document):
    date = me.DateField(required=True)
    weight = me.FloatField()

class Sleep(me.Document):
    date = me.DateField(required=True)
    duration_minutes = me.IntField()
    quality = me.IntField()  # 1-5
    notes = me.StringField()

class Water(me.Document):
    date = me.DateField(required=True)
    amount_ml = me.IntField()

class Medical(me.Document):
    date = me.DateField(required=True)
    systolic = me.IntField()
    diastolic = me.IntField()
    fasting_glucose = me.FloatField()
    heart_rate = me.IntField()
    spo2 = me.IntField()
    notes = me.StringField()

class Mood(me.Document):
    date = me.DateField(required=True)
    score = me.IntField()  # 1-5
    note = me.StringField()
