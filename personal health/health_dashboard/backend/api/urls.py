from django.urls import path
from . import views 
from api.views import send_otp, verify_otp
from api.views import complete_workout
urlpatterns = [ path("", views.ApiRoot.as_view(), name="api_root"), # <-- added 
               path("send-otp/",send_otp, name="send_otp"), 
               path("recommendations/<str:user_id>/", views.recommendation_api, name="recommendation_api"), 
               path("verify-otp/", verify_otp, name="verify_otp"), 
               path("workouts/", views.WorkoutListCreate.as_view(), name="workouts_list"), 
               path("workouts/<str:pk>/", views.WorkoutDetail.as_view(), name="workout_detail"), 
               path("meals/", views.MealListCreate.as_view(), name="meals_list"), 
               path("meals/<str:pk>/", views.MealDetail.as_view(), name="meal_detail"), 
               path("save-health-data/", views.save_health_data, name="save_health_data"),
                path("workouts/filter/", views.get_workouts, name="get_workouts"),
               path("api/workouts/<str:pk>/complete/", complete_workout, name="complete-workout"),
               

               path("weights/", views.WeightListCreate.as_view(), name="weights_list"), 
               path("weights/<str:pk>/", views.WeightDetail.as_view(), name="weight_detail"), 
               path("sleep/", views.SleepListCreate.as_view(), name="sleep_list"), 
               path("sleep/<str:pk>/", views.SleepDetail.as_view(), name="sleep_detail"), 
               path("water/", views.WaterListCreate.as_view(), name="water_list"), 
               path("water/<str:pk>/", views.WaterDetail.as_view(), name="water_detail"), 
               path("medical/", views.MedicalListCreate.as_view(), name="medical_list"), 
               path("medical/<str:pk>/", views.MedicalDetail.as_view(), name="medical_detail"), 
               path("mood/", views.MoodListCreate.as_view(), name="mood_list"), 
               path("mood/<str:pk>/", views.MoodDetail.as_view(), name="mood_detail"),
                ]