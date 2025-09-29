import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

import mongoengine
from api.models import Workout

# Connect to MongoDB
mongoengine.connect(db='health_dashboard_db', host='localhost', port=27017)


