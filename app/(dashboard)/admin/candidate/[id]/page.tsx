"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { toast } from "sonner"
import jsPDF from "jspdf"
interface CandidateData {
  id: number
  candidateName: string
  jobTitle: string
  matchScore: number
  matchedSkills: string[]
  missingSkills: string[]
  recommendedSkills: string[]
  summary: string
  date: string
  status?: string
}

export default function CandidateDetailsPage() {

  const params = useParams()

  const router = useRouter()

  const [candidate, setCandidate] =
    useState<CandidateData | null>(null)

  const [status, setStatus] =
    useState("Screening")

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "screeningHistory"
      )

    if (saved) {

      const history =
        JSON.parse(saved)

      const foundCandidate =
        history.find(
          (item: CandidateData) =>
            String(item.id) ===
            params.id
        )

      if (foundCandidate) {

        setCandidate(foundCandidate)

        setStatus(
          foundCandidate.status ||
          "Screening"
        )
      }
    }

  }, [params.id])

  const handleStatusUpdate = () => {

    const saved =
      localStorage.getItem(
        "screeningHistory"
      )

    if (!saved || !candidate)
      return

    const history =
      JSON.parse(saved)

    const updatedHistory =
      history.map(
        (item: CandidateData) => {

          if (
            item.id === candidate.id
          ) {

            return {
              ...item,
              status,
            }
          }

          return item
        }
      )

    localStorage.setItem(
      "screeningHistory",
      JSON.stringify(updatedHistory)
    )

    setCandidate({
      ...candidate,
      status,
    })

    toast.success(
  "Candidate status updated successfully!"
)

  }

  const getStatusColor = (



    
    currentStatus: string
  ) => {

    switch (currentStatus) {

      case "Shortlisted":
        return "bg-green-100 text-green-700"

      case "Interview Scheduled":
        return "bg-blue-100 text-blue-700"

      case "Selected":
        return "bg-purple-100 text-purple-700"

      case "Hired":
        return "bg-emerald-100 text-emerald-700"

      case "Rejected":
        return "bg-red-100 text-red-700"

      case "Review":
        return "bg-yellow-100 text-yellow-700"

      default:
        return "bg-muted text-gray-700"
    }
  }
const downloadPDFReport = () => {

  if (!candidate)
    return

  const doc =
    new jsPDF()

  // Title

  doc.setFontSize(22)

  doc.text(
    "Candidate ATS Report",
    20,
    20
  )

  // Candidate Info

  doc.setFontSize(14)

  doc.text(
    `Candidate Name: ${candidate.candidateName}`,
    20,
    40
  )

  doc.text(
    `Job Role: ${candidate.jobTitle}`,
    20,
    50
  )

  doc.text(
    `ATS Score: ${candidate.matchScore}%`,
    20,
    60
  )

  doc.text(
    `Status: ${status}`,
    20,
    70
  )

  doc.text(
    `Screened On: ${candidate.date}`,
    20,
    80
  )

  // Matched Skills

  doc.setFontSize(16)

  doc.text(
    "Matched Skills",
    20,
    100
  )

  doc.setFontSize(12)

  doc.text(
    candidate.matchedSkills.join(", "),
    20,
    110,
    {
      maxWidth: 170,
    }
  )

  // Missing Skills

  doc.setFontSize(16)

  doc.text(
    "Missing Skills",
    20,
    135
  )

  doc.setFontSize(12)

  doc.text(
    candidate.missingSkills.join(", "),
    20,
    145,
    {
      maxWidth: 170,
    }
  )

  // Recommended Skills

  doc.setFontSize(16)

  doc.text(
    "Recommended Skills",
    20,
    170
  )

  doc.setFontSize(12)

  doc.text(
    candidate.recommendedSkills.join(", "),
    20,
    180,
    {
      maxWidth: 170,
    }
  )

  // Summary

  doc.setFontSize(16)

  doc.text(
    "Resume Summary",
    20,
    210
  )

  doc.setFontSize(12)

  doc.text(
    candidate.summary,
    20,
    220,
    {
      maxWidth: 170,
    }
  )

  // Save PDF

  doc.save(
    `${candidate.candidateName}-ATS-Report.pdf`
  )
}
  if (!candidate) {

    return (

      <div className="p-10">

        <h1 className="text-2xl font-bold">

          Candidate Not Found

        </h1>

      </div>
    )
  }

  return (

    <div className="p-8 space-y-8">

      {/* HEADER */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">

            Candidate Report

          </h1>

          <p className="text-gray-500 mt-2">

            Complete ATS Resume Analysis

          </p>

        </div>
<div className="flex gap-3">

  <button
    onClick={downloadPDFReport}
    className="px-5 py-2 bg-black text-white rounded-lg"
  >

    Download PDF

  </button>

  <button
    onClick={() => router.back()}
    className="px-5 py-2 border rounded-lg"
  >

    Back

  </button>

</div>

      </div>

      {/* TOP CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Candidate */}

        <div className="border rounded-2xl p-6">

          <p className="text-gray-500">
            Candidate Name
          </p>

          <h2 className="text-2xl font-bold mt-2">

            {candidate.candidateName}

          </h2>

        </div>

        {/* Job Role */}

        <div className="border rounded-2xl p-6">

          <p className="text-gray-500">
            Job Role
          </p>

          <h2 className="text-2xl font-bold mt-2">

            {candidate.jobTitle}

          </h2>

        </div>

        {/* ATS */}

        <div className="border rounded-2xl p-6">

          <p className="text-gray-500">
            ATS Score
          </p>

          <h2
            className={`text-3xl font-bold mt-2 ${
              candidate.matchScore >= 70
                ? "text-green-600"
                : candidate.matchScore >= 50
                ? "text-yellow-500"
                : "text-red-500"
            }`}
          >

            {candidate.matchScore}%

          </h2>

        </div>

        {/* Status */}

        <div className="border rounded-2xl p-6">

          <p className="text-gray-500 mb-3">

            Candidate Status

          </p>

          <div
            className={`inline-flex px-4 py-2 rounded-full font-medium ${getStatusColor(status)}`}
          >

            {status}

          </div>

        </div>

      </div>

      {/* STATUS UPDATE */}

      <div className="border rounded-2xl p-6 bg-gray-50">

        <h2 className="text-2xl font-bold mb-5">

          HR Recruitment Workflow

        </h2>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="border rounded-xl px-4 py-3 min-w-[280px]"
          >

            <option>
              Screening
            </option>

            <option>
              Shortlisted
            </option>

            <option>
              Interview Scheduled
            </option>

            <option>
              Selected
            </option>

            <option>
              Hired
            </option>

            <option>
              Rejected
            </option>

          </select>

          <button
            onClick={handleStatusUpdate}
            className="bg-black text-white px-6 py-3 rounded-xl"
          >

            Update Status

          </button>

        </div>

      </div>

      {/* SUMMARY */}

      <div className="border rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-4">

          Resume Summary

        </h2>

        <p className="text-gray-700 whitespace-pre-line leading-8">

          {candidate.summary}

        </p>

      </div>

      {/* SKILLS */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* MATCHED */}

        <div className="border rounded-2xl p-6 bg-green-50">

          <h2 className="text-2xl font-bold text-green-700 mb-4">

            Matched Skills

          </h2>

          <div className="flex flex-wrap gap-3">

            {candidate.matchedSkills.map(
              (skill, index) => (

                <span
                  key={index}
                  className="bg-green-200 text-green-800 px-4 py-2 rounded-full"
                >

                  {skill}

                </span>
              )
            )}

          </div>

        </div>

        {/* MISSING */}

        <div className="border rounded-2xl p-6 bg-red-50">

          <h2 className="text-2xl font-bold text-red-700 mb-4">

            Missing Skills

          </h2>

          <div className="flex flex-wrap gap-3">

            {candidate.missingSkills.map(
              (skill, index) => (

                <span
                  key={index}
                  className="bg-red-200 text-red-800 px-4 py-2 rounded-full"
                >

                  {skill}

                </span>
              )
            )}

          </div>

        </div>

      </div>

      {/* RECOMMENDED */}

      <div className="border rounded-2xl p-6 bg-blue-50">

        <h2 className="text-2xl font-bold text-blue-700 mb-4">

          Recommended Skills

        </h2>

        <div className="flex flex-wrap gap-3">

          {candidate.recommendedSkills.map(
            (skill, index) => (

              <span
                key={index}
                className="bg-blue-200 text-blue-800 px-4 py-2 rounded-full"
              >

                {skill}

              </span>
            )
          )}

        </div>

      </div>

      {/* DATE */}

      <div className="text-sm text-gray-500">

        Screened on:
        {" "}
        {candidate.date}

      </div>

    </div>
  )
}