from pydantic import BaseModel



class Interview(BaseModel):
    candidateName: str
    jobTitle: str
    interviewDate: str
    interviewTime: str
    mode: str
    meetingLink: str
    interviewer: str
    status: str = "Scheduled"
