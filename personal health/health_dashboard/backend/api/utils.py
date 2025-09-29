from django.core.mail import send_mail
import requests
from django.conf import settings

def send_email_otp(identifier, otp):
    send_mail(
        subject="Your OTP Code",
        message=f"Your OTP is {otp}",
        from_email=settings.EMAIL_HOST_USER,
        recipient_list=[identifier],
        fail_silently=False,
    )
def send_sms_otp(phone, otp):
    url = "https://www.fast2sms.com/dev/bulkV2"
    payload = {
        "route": "q",
        "message": f"Your OTP is {otp}",
        "language": "english",
        "flash": 0,
        "numbers": phone,
    }
    headers = {
        "authorization": settings.FAST2SMS_API_KEY,
        "Content-Type": "application/json"
    }
    response = requests.post(url, headers=headers, json=payload)
    return response.json()
