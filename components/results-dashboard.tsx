"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import {
  CheckCircle,
  XCircle,
  Lightbulb,
  FileText,
  Share2,
  Download,
} from "lucide-react"

import { RankingTable } from "@/components/ranking-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { analyzeResume } from "@/lib/screening"

interface ResultsDashboardProps {
  onPrevious: () => void
}

interface ResultData {
  matchScore: number
  jobTitle: string
  matchedSkills: string[]
  missingSkills: string[]
  recommendedSkills: string[]
  summary: string

  email?: string
  phone?: string
}

export function ResultsDashboard({
  onPrevious,
}: ResultsDashboardProps) {

  const router = useRouter()

  const [results, setResults] =
    useState<ResultData>({
      matchScore: 0,
      jobTitle: "Software Engineer",
      matchedSkills: [],
      missingSkills: [],
      recommendedSkills: [],
      summary: "",
    })

  const [loading, setLoading] =
    useState(true)
const candidateStatus =
  results.matchScore >= 70
    ? "Shortlisted"
    : results.matchScore >= 50
    ? "Under Review"
    : "Not Shortlisted"


  useEffect(() => {

    async function runAnalysis() {

      try {

        setLoading(true)

        const storedResume =
          sessionStorage.getItem(
            "resumeFile"
          )

        const storedJobDescription =
          sessionStorage.getItem(
            "jobDescription"
          )

        const selectedJob =
          sessionStorage.getItem(
            "selectedJob"
          )

        if (
          !storedResume ||
          !storedJobDescription
        ) {

          setLoading(false)

          return
        }

        const parsedResume =
          JSON.parse(storedResume)

        const parsedJob =
          selectedJob
            ? JSON.parse(selectedJob)
            : null

        const response =
          await fetch(parsedResume.content)

        const blob =
          await response.blob()

        const resumeFile =
          new File(
            [blob],
            parsedResume.name,
            {
              type:
                parsedResume.type,
            }
          )

        const result =
          await analyzeResume(
            { file: resumeFile },
            storedJobDescription
          )

        setResults({

          matchScore:
            Number(result.matchScore) || 0,

          jobTitle:
            parsedJob?.title ||
            result.jobTitle ||
            "Software Engineer",

          matchedSkills:
            Array.isArray(
              result.matchedSkills
            )
              ? result.matchedSkills
              : [],

          missingSkills:
            Array.isArray(
              result.missingSkills
            )
              ? result.missingSkills
              : [],

          recommendedSkills:
            Array.isArray(
              result.recommendedSkills
            )
              ? result.recommendedSkills
              : [],

          summary:
            result.summary ||
            "Candidate analyzed successfully.",
            email:
            result.email || "",
            phone:
            result.phone || "",
        })

      } catch (error) {

        console.error(
          "ANALYSIS ERROR:",
          error
        )

      } finally {

        setLoading(false)

      }

    }

    runAnalysis()

  }, [])

  // =========================
  // SAVE CANDIDATE
  // =========================

  const handleSaveHistory =
    async () => {

      try {

        const storedResume =
          sessionStorage.getItem(
            "resumeFile"
          )

        const selectedJob =
          sessionStorage.getItem(
            "selectedJob"
          )

        const parsedResume =
          storedResume
            ? JSON.parse(
                storedResume
              )
            : null

        const parsedJob =
          selectedJob
            ? JSON.parse(
                selectedJob
              )
            : null

        const historyItem = {

          id: Date.now(),

          candidateName:
            parsedResume?.name ||
            "Candidate",

             email:
             results.email || "",
             phone:
             results.phone || "",

          jobId:
            parsedJob?._id ||
            parsedJob?.id ||
            null,

          jobTitle:
            parsedJob?.title ||
            "Software Engineer",

          date:
            new Date().toLocaleString(),

         status: candidateStatus,
          ...results,

          
        }

        await fetch(
          "http://127.0.0.1:8000/candidates",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              historyItem
            ),
          }
        )

        toast.success(
  "Candidate saved successfully!"
)

      } catch (error) {

        console.error(
          "SAVE ERROR:",
          error
        )

       toast.error(
  "Failed to save candidate"
)
      }
    }

  // =========================
  // NEW SCREENING
  // =========================

  const handleNewScreening = () => {

    sessionStorage.removeItem(
      "resumeFile"
    )

    sessionStorage.removeItem(
      "jobDescription"
    )

    sessionStorage.removeItem(
      "selectedJob"
    )

    router.push("/screening/1")
  }

  // =========================
  // EXPORT REPORT
  // =========================

  const handleExport = () => {

    const content = `
Resume Screening Report

Match Score:
${results.matchScore}%

Job Role:
${results.jobTitle}

Matched Skills:
${results.matchedSkills.join(", ")}

Missing Skills:
${results.missingSkills.join(", ")}

Recommended Skills:
${results.recommendedSkills.join(", ")}

Summary:
${results.summary}
`

    const blob =
      new Blob(
        [content],
        {
          type: "text/plain",
        }
      )

    const url =
      URL.createObjectURL(blob)

    const a =
      document.createElement("a")

    a.href = url

    a.download =
      "resume-report.txt"

    document.body.appendChild(a)

    a.click()

    document.body.removeChild(a)
  }

  // =========================
  // SHARE REPORT
  // =========================

  const handleShare =
    async () => {

      const shareText = `
Resume Screening Report

Match Score:
${results.matchScore}%

Job Role:
${results.jobTitle}
`

      if (navigator.share) {

        try {

          await navigator.share({
            title:
              "Resume Screening Report",

            text: shareText,
          })

        } catch (error) {

          console.log(error)

        }

      } else {

        navigator.clipboard.writeText(
          shareText
        )

       toast.success(
  "Report copied to clipboard!"
)
      }
    }

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (

      <div className="flex justify-center items-center h-[70vh]">

        <div className="text-lg font-semibold">

          Analyzing Resume...

        </div>

      </div>
    )
  }

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="flex items-start justify-between">

        <div>

          <h1 className="text-5xl font-bold">

            Match Analysis

          </h1>

          <p className="text-xl text-green-700 font-semibold mt-2">

            Job Role:
            {" "}
            {results.jobTitle}

          </p>

          <p className="text-muted-foreground mt-2">

            Resume screening completed successfully

          </p>

<div className="mt-4">

  <span
    className={`px-4 py-2 rounded-full font-semibold text-sm
      ${
        results.matchScore >= 70
          ? "bg-green-100 text-green-700"
          : results.matchScore >= 50
          ? "bg-yellow-100 text-yellow-700"
          : "bg-red-100 text-red-700"
      }
    `}
  >

    {candidateStatus}

  </span>

</div>

        </div>

        <div className="flex gap-3">

          <Button
            variant="outline"
            onClick={handleShare}
          >

            <Share2 className="w-4 h-4 mr-2" />

            Share

          </Button>

          <Button
            variant="outline"
            onClick={handleExport}
          >

            <Download className="w-4 h-4 mr-2" />

            Export

          </Button>

        </div>

      </div>

      {/* Main Grid */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ATS Score */}

        <Card>

          <CardContent className="p-8 flex flex-col items-center justify-center">

            <div className="relative w-56 h-56 flex items-center justify-center">

              <svg className="w-56 h-56 rotate-[-90deg]">

                <circle
                  cx="112"
                  cy="112"
                  r="90"
                  stroke="#e5e7eb"
                  strokeWidth="18"
                  fill="none"
                />

                <circle
                  cx="112"
                  cy="112"
                  r="90"
                  stroke={
                    results.matchScore >= 70
                      ? "#16a34a"
                      : results.matchScore >= 50
                      ? "#eab308"
                      : "#dc2626"
                  }
                  strokeWidth="18"
                  fill="none"
                  strokeDasharray="565"
                  strokeDashoffset={
                    565 -
                    (565 *
                      results.matchScore) /
                      100
                  }
                  strokeLinecap="round"
                  style={{
                    transition:
                      "stroke-dashoffset 1s ease",
                  }}
                />

              </svg>

              <div className="absolute text-center">

                <div
                  className={`text-6xl font-bold ${
                    results.matchScore >= 70
                      ? "text-green-600"
                      : results.matchScore >= 50
                      ? "text-yellow-500"
                      : "text-red-600"
                  }`}
                >

                  {results.matchScore}%

                </div>

                <div className="text-muted-foreground mt-2">

                  Match Score

                </div>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Skills */}

        <div className="space-y-4">

          {/* Matched */}

          <Card className="border-green-200 bg-green-50">

            <CardContent className="p-6">

              <div className="flex items-center gap-2 mb-4">

                <CheckCircle className="text-green-600 w-6 h-6" />

                <h3 className="text-2xl font-bold">

                  Matched Skills
                  {" "}
                  ({results.matchedSkills.length})

                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {results.matchedSkills.map(
                  (skill) => (

                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-green-200 text-green-800 text-sm"
                    >

                      {skill}

                    </span>
                  )
                )}

              </div>

            </CardContent>

          </Card>

          {/* Missing */}

          <Card className="border-red-200 bg-red-50">

            <CardContent className="p-6">

              <div className="flex items-center gap-2 mb-4">

                <XCircle className="text-red-600 w-6 h-6" />

                <h3 className="text-2xl font-bold">

                  Missing Skills
                  {" "}
                  ({results.missingSkills.length})

                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {results.missingSkills.map(
                  (skill) => (

                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-red-200 text-red-800 text-sm"
                    >

                      {skill}

                    </span>
                  )
                )}

              </div>

            </CardContent>

          </Card>

          {/* Recommended */}

          <Card className="border-blue-200 bg-blue-50">

            <CardContent className="p-6">

              <div className="flex items-center gap-2 mb-4">

                <Lightbulb className="text-blue-600 w-6 h-6" />

                <h3 className="text-2xl font-bold">

                  Recommended Skills
                  {" "}
                  ({results.recommendedSkills.length})

                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {results.recommendedSkills.map(
                  (skill) => (

                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-blue-200 text-blue-800 text-sm"
                    >

                      {skill}

                    </span>
                  )
                )}

              </div>

            </CardContent>

          </Card>

        </div>

      </div>

      {/* Summary */}

      <Card>

        <CardContent className="p-6">

          <div className="flex items-center gap-2 mb-4">

            <FileText className="text-green-600 w-6 h-6" />

            <h3 className="text-2xl font-bold">

              Resume Summary

            </h3>

          </div>

          <p className="text-lg leading-8">

            {results.summary}

          </p>

        </CardContent>

      </Card>

      {/* Ranking Table */}

      {results.matchedSkills.length > 0 && (

        <RankingTable
          matchedSkills={
            results.matchedSkills
          }
          missingSkills={
            results.missingSkills
          }
          recommendedSkills={
            results.recommendedSkills
          }
        />
      )}

      {/* Buttons */}

      <div className="flex justify-between pt-4">

        <Button
          variant="outline"
          onClick={onPrevious}
        >

          Back

        </Button>

        <div className="flex gap-3">

          <Button
            variant="outline"
            onClick={
              handleNewScreening
            }
          >

            New Screening

          </Button>

         <Button
  onClick={handleSaveHistory}
>

  Save Candidate ({candidateStatus})

</Button>

        </div>

      </div>

    </div>
  )
}