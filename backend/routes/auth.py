from fastapi import APIRouter
from models.recruiter import Recruiter
from database import recruiter_collection
import bcrypt
from jose import jwt
from datetime import datetime, timedelta
from models.login import LoginRequest

router = APIRouter()

@router.post("/signup")
async def signup(recruiter: Recruiter):

    try:

        existingUser = recruiter_collection.find_one(
            {"email": recruiter.email}
        )

        if existingUser:
            return {
                "message":
                "Email already exists"
            }

        hashedPassword = bcrypt.hashpw(
            recruiter.password.encode('utf-8'),
            bcrypt.gensalt()
        ).decode('utf-8')

        user = {
            "name": recruiter.name,
            "email": recruiter.email,
            "password": hashedPassword
        }

        recruiter_collection.insert_one(
            user
        )

        return {
            "message":
            "Signup successful"
        }

    except Exception as e:

        return {
            "error": str(e)
        }
    
    

SECRET_KEY = "TalentMatchSecretKey"
ALGORITHM = "HS256"

@router.post("/login")
async def login(data: LoginRequest):

    try:

        email = data.email
        password = data.password

        user = recruiter_collection.find_one(
            {"email": email}
        )

        if not user:

            return {
                "message":
                "User not found"
            }

        passwordMatched = bcrypt.checkpw(
            password.encode('utf-8'),
            user["password"].encode('utf-8')
        )

        if not passwordMatched:

            return {
                "message":
                "Invalid password"
            }

        tokenData = {
            "email": email,
            "exp": datetime.utcnow()
            + timedelta(hours=24)
        }

        token = jwt.encode(
            tokenData,
            SECRET_KEY,
            algorithm=ALGORITHM
        )

        return {

            "message":
            "Login successful",

            "token":
            token,

            "name":
            user["name"]
        }

    except Exception as e:

        return {
            "error":
            str(e)
        }