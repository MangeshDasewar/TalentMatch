export interface ScreeningResult {
  matchScore: number
  jobTitle: string
  matchedSkills: string[]
  missingSkills: string[]
  recommendedSkills: string[]
  summary: string

  email?: string
  phone?: string
}

export async function analyzeResume(
  resume: any,
  jobDescription: string
): Promise<ScreeningResult> {

  const formData = new FormData()

  // Send resume file
  formData.append("resume", resume.file)

  // Send job description
  formData.append("job_desc", jobDescription)

  try {

    const response = await fetch(
      "http://127.0.0.1:8000/analyze",
      {
        method: "POST",
        body: formData,
      }
    )

    if (!response.ok) {
      throw new Error("Failed to analyze resume")
    }

    const data = await response.json()

    console.log("API RESPONSE:", data)

    return {

  matchScore: Number(data.matchScore) || 0,

  jobTitle: data.jobTitle || "Software Engineer",

  matchedSkills: Array.isArray(data.matchedSkills)
    ? data.matchedSkills
    : [],

  missingSkills: Array.isArray(data.missingSkills)
    ? data.missingSkills
    : [],

  recommendedSkills: Array.isArray(
    data.recommendedSkills
  )
    ? data.recommendedSkills
    : [],

  summary:
    data.summary ||
    "Candidate analyzed successfully.",

  email:
    data.email || "",

  phone:
    data.phone || "",
}

  } catch (error) {

    console.error("API ERROR:", error)

    return {

      matchScore: 0,

      jobTitle: "Software Engineer",

      matchedSkills: [],

      missingSkills: [],

      recommendedSkills: [],

      summary: "Failed to analyze resume",

      email: "",

      phone: "",
    }
  }
}      