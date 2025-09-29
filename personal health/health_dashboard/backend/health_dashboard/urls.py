from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponseRedirect
from api.views import send_otp, verify_otp


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    path('', lambda request: HttpResponseRedirect('/api/')),  # redirect root to /api/
    path("send-otp/", send_otp, name="send_otp"),
    path("verify-otp/", verify_otp, name="verify_otp"),
    
]
