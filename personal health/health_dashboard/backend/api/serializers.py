from rest_framework import serializers 
from .models import Workout, Meal, Weight, Sleep, Water, Medical, Mood
from .models import User
class UserSerializer(serializers.Serializer):
    id = serializers.CharField(read_only=True)
    contact = serializers.CharField()
    contact_type = serializers.ChoiceField(choices=["email", "phone"])
    otp = serializers.CharField(read_only=True)

    def create(self, validated_data):
        from .models import User
        user = User(**validated_data)
        user.save()
        return user
from .models import Meal


# Helper base to reduce repetition
class MongoEngineSerializer(serializers.Serializer):
    def to_representation(self, instance):
        # Convert mongoengine Document -> dict
        d = instance.to_mongo().to_dict()
        d["id"] = str(d.pop("_id"))
        # convert date fields to ISO string if they are date objects
        for k, v in list(d.items()):
            from datetime import date, datetime
            if isinstance(v, (date, datetime)):
                d[k] = v.isoformat()
        return d

    def create(self, validated_data):
        # should be implemented in subclass if needed
        raise NotImplementedError

    def update(self, instance, validated_data):
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance




# Workout
class WorkoutSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    exercise_type = serializers.CharField(allow_blank=True, required=False)
    duration = serializers.IntegerField(required=False)
    calories_burned = serializers.IntegerField(required=False)
    notes = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        obj = Workout(**validated_data)
        obj.save()
        return obj

# Meal
class MealSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    meal_type = serializers.CharField(required=False, allow_blank=True)
    food_item = serializers.CharField(required=False, allow_blank=True)
    calories = serializers.IntegerField(required=False)
    protein = serializers.FloatField(required=False)
    carbs = serializers.FloatField(required=False)
    fats = serializers.FloatField(required=False)
    notes = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        obj = Meal(**validated_data)
        obj.save()
        return obj

# Weight
class WeightSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    weight = serializers.FloatField()

    def create(self, validated_data):
        obj = Weight(**validated_data)
        obj.save()
        return obj

# Sleep
class SleepSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    duration_minutes = serializers.IntegerField()
    quality = serializers.IntegerField(required=False)
    notes = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        obj = Sleep(**validated_data)
        obj.save()
        return obj

# Water
class WaterSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    amount_ml = serializers.IntegerField()

    def create(self, validated_data):
        obj = Water(**validated_data)
        obj.save()
        return obj

# Medical
class MedicalSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    systolic = serializers.IntegerField(required=False)
    diastolic = serializers.IntegerField(required=False)
    fasting_glucose = serializers.FloatField(required=False)
    heart_rate = serializers.IntegerField(required=False)
    spo2 = serializers.IntegerField(required=False)
    notes = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        obj = Medical(**validated_data)
        obj.save()
        return obj

# Mood
class MoodSerializer(MongoEngineSerializer):
    id = serializers.CharField(read_only=True)
    date = serializers.DateField()
    score = serializers.IntegerField()
    note = serializers.CharField(required=False, allow_blank=True)

    def create(self, validated_data):
        obj = Mood(**validated_data)
        obj.save()
        return obj
