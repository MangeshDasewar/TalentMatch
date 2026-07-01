export async function analyzeResume(file: File, jobDesc: string) {
  const formData = new FormData()

  formData.append("file", file)
  formData.append("job_desc", jobDesc)

  const response = await fetch("http://127.0.0.1:8000/analyze", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Failed to analyze resume")
  }

  return response.json()
}