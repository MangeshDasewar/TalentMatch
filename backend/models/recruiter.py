from pydantic import BaseModel, EmailStr

class Recruiter(BaseModel):
    name: str
    email: EmailStr
    password: str