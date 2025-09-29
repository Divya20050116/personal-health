"""
Django settings for health_dashboard project (minimal for MongoEngine + DRF).
"""

from pathlib import Path
import os
import mongoengine
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.getenv("SECRET_KEY", "change-this-in-prod")
DEBUG = True

ALLOWED_HOSTS = []
# Email Config (use your Gmail or SMTP provider)
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = 'divimega1201@gmail.com'   # your email
EMAIL_HOST_PASSWORD = 'dsga adkx wyim sbnl'  # Gmail App password (not normal pwd)
DEFAULT_FROM_EMAIL = EMAIL_HOST_USER

DATABASES = {}



# Application definition
INSTALLED_APPS = [
'rest_framework',
'django.contrib.admin',
'django.contrib.auth',
'django.contrib.contenttypes',
'django.contrib.sessions',
'django.contrib.messages',
'django.contrib.staticfiles',
'api'
  # your app
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",  # must be high
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "health_dashboard.urls"

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],  # You can add paths to custom templates here
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = "health_dashboard.wsgi.application"

# REST Framework (minimal)
REST_FRAMEWORK = {
    "DEFAULT_RENDERER_CLASSES": [
        "rest_framework.renderers.JSONRenderer",
    ]
}
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/health_dashboard_db")
mongoengine.connect(host=MONGO_URI)

# Static files
STATIC_URL = "/static/"

# CORS
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",  # React dev server
]

# Simple DB-less default, no Django ORM DB needed
# If you still have DATABASES commented or present, it's OK (we're using mongoengine)
