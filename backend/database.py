from pymongo import MongoClient

# MongoDB Local Connection
client = MongoClient(
    "mongodb://localhost:27017/"
)

# Database Name
DATABASE = client["talentmatch"]

# Collections
jobs_collection = DATABASE["jobs"]

candidates_collection = DATABASE[
    "candidates"
]

interviews_collection = DATABASE[
    "interviews"
]

recruiter_collection = DATABASE[
    "recruiters"
    ]

email_logs_collection = DATABASE[
    "email_logs"
    ]