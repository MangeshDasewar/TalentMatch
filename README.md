# TalentMatch AI – Intelligent Recruitment Management System

TalentMatch AI is a web-based Recruitment Management System that automates the hiring process using ATS-based resume screening. The system helps recruiters efficiently manage job postings, screen resumes, schedule interviews, and communicate with candidates through automated email notifications.

## 🚀 Features

- 🔐 Recruiter Authentication (Login & Signup)
- 📄 ATS-Based Resume Screening
- 📊 ATS Score Generation
- 👨‍💼 Candidate Management
- 💼 Job Posting Management
- 📅 Interview Scheduling
- 📧 Automated Email Notifications
- 📜 Email History Tracking
- 📈 Recruitment Analytics Dashboard

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- TypeScript
- Tailwind CSS

### Backend
- FastAPI
- Python

### Database
- MongoDB

### Other Tools
- Gmail SMTP
- JWT Authentication
- RESTful APIs
- Postman
- Swagger UI
- Git & GitHub

---

## 📂 Project Structure

```
TalentMatch/
│
├── app/                  # Next.js Frontend
├── backend/              # FastAPI Backend
├── components/           # Reusable UI Components
├── public/               # Static Files
├── package.json
├── README.md
└── ...
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/MangeshDasewar/TalentMatch.git
```

### 2. Open the Project

```bash
cd TalentMatch
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Run Frontend

```bash
npm run dev
```

Frontend URL:

```
http://localhost:3000
```

### 5. Run Backend

```bash
cd backend
uvicorn main:app --reload
```

Backend URL:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

### 6. Start MongoDB

Ensure MongoDB is running locally on:

```
mongodb://localhost:27017
```

---
---

## 🔐 Important Configuration

For security reasons, personal email credentials have been removed from this project.

To enable email notifications, open:

```
backend/utils/email_service.py
```

and replace the placeholder values with your own Gmail credentials.

Example:

```python
EMAIL = "your_email@gmail.com"
PASSWORD = "your_gmail_app_password"
```

> **Note:** Use a Gmail **App Password**, not your normal Gmail account password.

Without configuring these credentials, the email notification feature (Interview Scheduled, Selected, and Rejected emails) will not work.


## 🔮 Future Enhancements

- AI-based Candidate Ranking
- Video Interview Integration
- Mobile Application
- Cloud Deployment

---

## 👨‍💻 Author

**Mangesh Dasewar**

