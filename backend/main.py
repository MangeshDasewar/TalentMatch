from database import (
    jobs_collection,
    candidates_collection,
    interviews_collection,
    email_logs_collection

)
from utils.email_service import send_email
import re
from bson import ObjectId
from database import DATABASE
from fastapi import FastAPI, UploadFile, File, Form
from database import email_logs_collection
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
from routes.auth import router as authRouter
from routes.interview import (
    router as interviewRouter
)
from routes.report import router as reportRouter


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(
    reportRouter,
    tags=["Reports"]
)

def extract_text(file):
    text = ""
    try:
        with pdfplumber.open(file) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text(layout=False)
                if page_text:
                    text += page_text + " "
                    
    except Exception as e:
        print("PDF PLUMBER READ ERROR:", e)

    print("=========== RESUME TEXT ===========")
    print(text[:3000])
    print("===================================")

    return text.lower()

app.include_router(
    authRouter,
    tags=["Authentication"]
)

app.include_router(
    interviewRouter,
    tags=["Interview"]
)

@app.get("/")
def home():
   return {
    "message": "ATS API Running",
    "database": str(DATABASE.name)
}

# =========================
# CREATE JOB API
# =========================
@app.post("/jobs")
async def create_job(job: dict):
    result = jobs_collection.insert_one(job)
    return {
        "message": "Job created successfully",
        "id": str(result.inserted_id)
    }

# =========================
# GET ALL JOBS API
# =========================
@app.get("/jobs")
async def get_jobs():
    jobs = []
    for job in jobs_collection.find():
        job["_id"] = str(job["_id"])
        jobs.append(job)
    return jobs

# =========================
# GET SINGLE JOB
# =========================
@app.get("/jobs/{job_id}")
async def get_job(job_id: str):
    job = jobs_collection.find_one({"_id": ObjectId(job_id)})
    if not job:
        return {"message": "Job not found"}
    job["_id"] = str(job["_id"])
    return job

# =========================
# UPDATE JOB API
# =========================
@app.put("/jobs/{job_id}")
async def update_job(job_id: str, updated_job: dict):
    result = jobs_collection.update_one(
        {"_id": ObjectId(job_id)},
        {"$set": updated_job}
    )
    return {"message": "Job updated successfully"}

# =========================
# DELETE JOB API
# =========================
@app.delete("/jobs/{job_id}")
async def delete_job(job_id: str):
    result = jobs_collection.delete_one({"_id": ObjectId(job_id)})
    return {"message": "Job deleted successfully"}

# =========================
# SAVE CANDIDATE API
# =========================
@app.post("/candidates")
async def save_candidate(candidate: dict):
    result = candidates_collection.insert_one(candidate)
    return {
        "message": "Candidate saved successfully",
        "id": str(result.inserted_id)
    }

# =========================
# GET CANDIDATES API
# =========================
@app.get("/candidates")
async def get_candidates():
    candidates = []
    for candidate in candidates_collection.find():
        candidate["_id"] = str(candidate["_id"])
        candidates.append(candidate)
    return candidates


@app.get("/email-history")
async def get_email_history():

    logs = []

    for log in email_logs_collection.find():

        log["_id"] = str(log["_id"])

        logs.append(log)

    return logs

# =========================
# UPDATE CANDIDATE STATUS
# =========================
@app.put("/candidates/{candidate_id}")
async def update_candidate_status(
    candidate_id: str,
    data: dict
):

    status = data["status"]

    candidates_collection.update_one(
        {
            "id": int(candidate_id)
        },
        {
            "$set": {
                "status": status
            }
        }
    )

    candidate = candidates_collection.find_one(
        {
            "id": int(candidate_id)
        }
    )

    if candidate and candidate.get("email"):

        # Selected Email

        if status == "Selected":

            send_email(
                candidate["email"],
                "Congratulations! You Have Been Selected",
                f"""
Dear Candidate,

Congratulations!

We are pleased to inform you that you have been selected for the position of:

{candidate["jobTitle"]}

Our recruitment team will contact you shortly regarding the next steps.

We wish you success in your journey with us.

Regards,
TalentMatch Recruitment Team
"""
            )

        # Rejected Email

        elif status == "Rejected":

            send_email(
                candidate["email"],
                "Application Status Update",
                f"""
Dear Candidate,

Thank you for your interest in the position of:

{candidate["jobTitle"]}

After careful consideration, we regret to inform you that we will not be moving forward with your application.

We sincerely appreciate the time and effort you invested in the process.

We wish you success in your future endeavors.

Regards,
TalentMatch Recruitment Team
"""
            )

    return {
        "message":
        "Status updated successfully"
    }

# =========================
# DELETE CANDIDATE
# =========================
@app.delete("/candidates/{candidate_id}")
async def delete_candidate(
    candidate_id: str
):

    # Find candidate first

    candidate = candidates_collection.find_one(
        {
            "id": int(candidate_id)
        }
    )

    # Delete related interviews

    if candidate:

        interviews_collection.delete_many(
            {
                "candidateName":
                candidate["candidateName"]
            }
        )

    # Delete candidate

    candidates_collection.delete_one(
        {
            "id": int(candidate_id)
        }
    )

    return {
        "message":
        "Candidate deleted successfully"
    }


@app.post("/analyze")
async def analyze(
    resume: UploadFile = File(...),
    job_desc: str = Form(...)
):
    text = extract_text(resume.file)

    # =========================================================
    # EMAIL EXTRACTION
    # =========================================================
    emails = re.findall(
        r'\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b',
        text
    )
    print("ALL EMAILS:", emails)
    
    email = emails[0] if emails else ""
    print("RESUME EMAIL SELECTED:", email)

    



    

    # =========================
    # PHONE EXTRACTION
    # =========================
    phones = re.findall(
        r'(?:\+91[\s-]?)?[6-9]\d{9}',
        text
    )
    print("ALL PHONES:", phones)
    phone = phones[0] if phones else ""
    print("PHONE:", phone)
    
    skills_list = [
        "python", "java", "c", "c++", "c#", "javascript", "typescript", "php", "ruby", "swift", "kotlin", "go", "rust", "scala", "r", "matlab",
        "html", "css", "react", "next.js", "angular", "vue.js", "tailwind css", "bootstrap", "jquery",
        "node.js", "express.js", "django", "flask", "fastapi", "spring boot", "laravel", "asp.net",
        "mysql", "postgresql", "mongodb", "oracle", "sqlite", "firebase", "redis", "mariadb",
        "machine learning", "deep learning", "artificial intelligence", "nlp", "computer vision", "tensorflow", "keras", "pytorch", "scikit-learn", "opencv", "pandas", "numpy", "matplotlib", "seaborn", "data analysis", "data visualization", "statistics", "tableau", "power bi", "excel",
        "aws", "azure", "google cloud", "docker", "kubernetes", "jenkins", "terraform", "ansible", "ci/cd",
        "rest api", "graphql", "postman",
        "android", "ios", "flutter", "react native",
        "ethical hacking", "penetration testing", "network security", "cybersecurity", "kali linux", "wireshark", "metasploit",
        "tcp/ip", "dns", "routing", "switching", "ccna",
        "linux", "ubuntu", "windows server", "rocky linux", "unix",
        "git", "github", "gitlab", "bitbucket",
        "selenium", "junit", "pytest", "manual testing", "automation testing",
        "sap", "salesforce", "servicenow",
        "oop", "data structures", "algorithms", "design patterns", "microservices",
        "communication", "leadership", "teamwork", "problem solving", "critical thinking", "time management", "adaptability", "presentation skills"
    ]

    resume_skills = [s for s in skills_list if s in text]
    job_skills = [s for s in skills_list if s in job_desc.lower()]

    matched = list(set(resume_skills) & set(job_skills))
    missing = list(set(job_skills) - set(resume_skills))

    if len(job_skills) == 0:
        score = 0
    else:
        score = round((len(matched) / len(job_skills)) * 100, 2)

    job_title = "Software Engineer"
    job_lines = job_desc.splitlines()
    for line in job_lines:
        clean_line = line.strip()
        if clean_line.lower().startswith("job title"):
            parts = clean_line.split(":")
            if len(parts) > 1:
                job_title = parts[1].strip()
            break

    recommended = ["Leadership", "Communication", "Problem Solving", "Teamwork", "Time Management"]

    summary = f"""
Candidate matched {len(matched)} out of {len(job_skills)} required skills.

Strong technical skills found in:
{", ".join(matched) if matched else "No matching skills detected"}.

Missing important skills:
{", ".join(missing[:5]) if missing else "No missing skills"}.

Overall ATS compatibility score is {score}%.
"""

    return {
        "matchScore": score,
        "jobTitle": job_title,
        "matchedSkills": matched,
        "missingSkills": missing,
        "recommendedSkills": recommended,
        "summary": summary,
        "email": email,
        "phone": phone
    }