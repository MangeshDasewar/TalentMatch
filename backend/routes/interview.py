from fastapi import APIRouter
from models.interview import Interview
from utils.email_service import send_email
from bson import ObjectId


from datetime import datetime
from database import (
    interviews_collection,
    candidates_collection,
    email_logs_collection
)
router = APIRouter()


# ==========================================
# CREATE INTERVIEW
# ==========================================

@router.post("/interviews")
async def create_interview(
    interview: Interview
):

    interviewData = interview.dict()

    interviews_collection.insert_one(
        interviewData
    )

    candidates_collection.update_one(
        {
            "candidateName":
            interview.candidateName,

            "jobTitle":
            interview.jobTitle
        },
        {
            "$set": {
                "status":
                "Interview Scheduled"
            }
        }
    )

    candidate = candidates_collection.find_one(
        {
            "candidateName":
            interview.candidateName,

            "jobTitle":
            interview.jobTitle
        }
    )

    email_sent = False

    if candidate and candidate.get("email"):

        email_sent = send_email(
            candidate["email"],
            "Interview Scheduled - TalentMatch",
            f"""
Dear Candidate,

Your interview has been scheduled.

Job Role: {interview.jobTitle}

Date: {interview.interviewDate}

Time: {interview.interviewTime}

Mode: {interview.mode}

Interviewer: {interview.interviewer}

Meeting Link:
{interview.meetingLink}

Best of luck!

Regards,
TalentMatch Recruitment Team
"""
        )

        email_logs_collection.insert_one(

    {
        "candidateName": candidate["candidateName"],
        "email": candidate["email"],
        "jobTitle": candidate["jobTitle"],
        "emailType": "Interview Scheduled",
        "status": "Sent" if email_sent else "Failed",
        "sentAt": datetime.now().strftime("%d-%m-%Y %H:%M")
    }
)

    return {
        "message":
        "Interview scheduled successfully",
        "emailSent":
        email_sent
    }




# ==========================================
# GET INTERVIEWS
# ==========================================

@router.get("/interviews")
async def get_interviews():

    interviews = []

    for interview in interviews_collection.find():

        interview["_id"] = str(
            interview["_id"]
        )

        interviews.append(
            interview
        )

    return interviews


# ==========================================
# UPDATE INTERVIEW STATUS
# ==========================================

@router.put("/interviews/{interview_id}/status")
async def update_interview_status(
    interview_id: str,
    status: str
):

    interviews_collection.update_one(
        {
            "_id": ObjectId(
                interview_id
            )
        },
        {
            "$set": {
                "status": status
            }
        }
    )

    interview = interviews_collection.find_one(
        {
            "_id": ObjectId(
                interview_id
            )
        }
    )

    email_sent = False

    if interview:

        result = candidates_collection.update_one(
            {
                "candidateName":
                interview["candidateName"],

                "jobTitle":
                interview["jobTitle"]
            },
            {
                "$set": {
                    "status": status
                }
            }
        )

        print(
            "Candidate Name:",
            interview["candidateName"]
        )

        print(
            "Job Title:",
            interview["jobTitle"]
        )

        print(
            "Matched Count:",
            result.matched_count
        )

        print(
            "Modified Count:",
            result.modified_count
        )

        candidate = candidates_collection.find_one(
            {
                "candidateName":
                interview["candidateName"],

                "jobTitle":
                interview["jobTitle"]
            }
        )

        if candidate and candidate.get("email"):

            # ==========================
            # SELECTED EMAIL
            # ==========================

            if status == "Selected":

                print(
                    "Sending status email:",
                    status,
                    candidate["email"]
                )

                email_sent = send_email(
                    candidate["email"],
                    "Congratulations! You Have Been Selected",
                    f"""
Dear Candidate,

Congratulations!

We are pleased to inform you that you have been selected for the position of:

{interview["jobTitle"]}

Our recruitment team will contact you shortly regarding the next steps.

We wish you success in your journey with us.

Regards,
TalentMatch Recruitment Team
"""
                )

                email_logs_collection.insert_one(
    {
        "candidateName": candidate["candidateName"],
        "email": candidate["email"],
        "jobTitle": candidate["jobTitle"],
        "emailType": "Selected",
        "status": "Sent" if email_sent else "Failed",
        "sentAt": datetime.now().strftime("%d-%m-%Y %H:%M")
    }
)

            # ==========================
            # REJECTED EMAIL
            # ==========================

            elif status == "Rejected":

                email_sent = send_email(
                    candidate["email"],
                    "Application Status Update",
                    f"""
Dear Candidate,

Thank you for your interest in the position of:

{interview["jobTitle"]}

After careful consideration, we regret to inform you that we will not be moving forward with your application at this time.

We sincerely appreciate the time and effort you invested in the interview process.

We wish you success in your future endeavors.

Regards,
TalentMatch Recruitment Team
"""
                )

                email_logs_collection.insert_one(
                    {
                        "candidateName": candidate["candidateName"],

"email": candidate["email"],

"jobTitle": candidate["jobTitle"],

"emailType": "Rejected",

"status": "Sent" if email_sent else "Failed",

"sentAt": datetime.now().strftime("%d-%m-%Y %H:%M")

                    }
                )
    return {
        "message":
        "Status updated successfully",
        "emailSent":
        email_sent
    }


