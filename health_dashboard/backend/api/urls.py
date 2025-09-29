from django.urls import path
from . import views 
from api.views import send_otp, verify_otp, complete_workout

urlpatterns = [
    path("", views.ApiRoot.as_view(), name="api_root"),

    # Registration OTP
    path("send-otp/", send_otp, name="send_otp"),
    path("verify-otp/", verify_otp, name="verify_otp"),

    # Login + Forgot Password
     path("login_user/", views.login_user, name="login_user"),

    path("forgot-password/send-otp/", views.forgot_password_send_otp, name="forgot_password_send_otp"),
    path("forgot-password/reset/", views.reset_password, name="reset_password"),

    # Health Data + Recommendations
    path("save-health-data/", views.save_health_data, name="save_health_data"),
    path('get_health_data/', views.get_health_data, name='get_health_data'),
    path("recommendations/<str:user_id>/", views.recommendation_api, name="recommendation_api"),

    # Workouts
    path("workouts/", views.WorkoutListCreate.as_view(), name="workouts_list"),
    path("workouts/<str:pk>/", views.WorkoutDetail.as_view(), name="workout_detail"),
    path("workouts/filter/", views.get_workouts, name="get_workouts"),
    path("workouts/<str:pk>/complete/", complete_workout, name="complete_workout"),

    # Meals
    path("meals/", views.MealListCreate.as_view(), name="meals_list"),
    path("meals/<str:pk>/", views.MealDetail.as_view(), name="meal_detail"),

    # Weights
    path("weights/", views.WeightListCreate.as_view(), name="weights_list"),
    path("weights/<str:pk>/", views.WeightDetail.as_view(), name="weight_detail"),

    # Sleep
    path("sleep/", views.SleepListCreate.as_view(), name="sleep_list"),
    path("sleep/<str:pk>/", views.SleepDetail.as_view(), name="sleep_detail"),
    

    # Water
    path("water/", views.WaterListCreate.as_view(), name="water_list"),
    path("water/<str:pk>/", views.WaterDetail.as_view(), name="water_detail"),

    # Medical
    path("medical/", views.MedicalListCreate.as_view(), name="medical_list"),
    path("medical/<str:pk>/", views.MedicalDetail.as_view(), name="medical_detail"),

    # Mood
    path("mood/", views.MoodListCreate.as_view(), name="mood_list"),
    path("mood/<str:pk>/", views.MoodDetail.as_view(), name="mood_detail"),
]
