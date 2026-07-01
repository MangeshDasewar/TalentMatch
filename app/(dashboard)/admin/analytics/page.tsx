"use client"

import { useEffect, useState } from "react"

import {
  Users,
  Briefcase,
  CheckCircle,
  XCircle,
  BarChart3,
  Trophy,
} from "lucide-react"

interface Candidate {

  _id?: string

  id: number

  candidateName: string

  jobTitle: string

  matchScore: number

  status?: string
}

interface Job {

  _id?: string

  title: string
}

interface Interview {

  _id?: string

  candidateName: string

  status: string
}

export default function AnalyticsPage() {

  const [candidates, setCandidates] =
    useState<Candidate[]>([])

  const [jobs, setJobs] =
    useState<Job[]>([])


    const [interviews, setInterviews] =
  useState<Interview[]>([])
  // =========================
  // FETCH DATA
  // =========================
  
  useEffect(() => {

    const fetchData =
      async () => {

        try {

          // Candidates

          const candidateResponse =
            await fetch(
              "http://127.0.0.1:8000/candidates"
            )
          const candidateData =
            await candidateResponse.json()

          setCandidates(candidateData)

const interviewResponse =
  await fetch(
    "http://127.0.0.1:8000/interviews"
  )

const interviewData =
  await interviewResponse.json()

setInterviews(
  interviewData
)

          // Jobs

          const jobsResponse =
            await fetch(
              "http://127.0.0.1:8000/jobs"
            )

          const jobsData =
            await jobsResponse.json()

          setJobs(jobsData)

        } catch (error) {

          console.error(error)
        }
      }
    fetchData()

  }, [])

  // =========================
  // STATS
  // =========================

  const shortlisted =
    candidates.filter(
      candidate =>
        candidate.status ===
        "Shortlisted"
    ).length

  const rejected =
    candidates.filter(
      candidate =>
        candidate.status ===
        "Rejected"
    ).length

  const pending =
    candidates.filter(
      candidate =>
        candidate.status ===
        "Pending"
    ).length

const interviewScheduled =
  interviews.filter(
    interview =>
      interview.status ===
      "Scheduled"
  ).length

const completedInterviews =
  interviews.filter(
    interview =>
      interview.status ===
      "Completed"
  ).length

const selectedCandidates =
  candidates.filter(
    candidate =>
      candidate.status ===
      "Selected"
  ).length

const cancelledInterviews =
  interviews.filter(
    interview =>
      interview.status ===
      "Cancelled"
  ).length


  const averageScore =
    candidates.length > 0
      ? Math.round(
          candidates.reduce(
            (acc, curr) =>
              acc + curr.matchScore,
            0
          ) / candidates.length
        )
      : 0

  // =========================
  // TOP CANDIDATES
  // =========================

  const topCandidates =
    [...candidates]
      .sort(
        (a, b) =>
          b.matchScore -
          a.matchScore
      )
      .slice(0, 5)

  // =========================
  // SCORE DISTRIBUTION
  // =========================

  const highScores =
    candidates.filter(
      c => c.matchScore >= 70
    ).length

  const mediumScores =
    candidates.filter(
      c =>
        c.matchScore >= 50 &&
        c.matchScore < 70
    ).length

  const lowScores =
    candidates.filter(
      c => c.matchScore < 50
    ).length

  return (

    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <h1 className="text-4xl font-bold">

          Recruitment Analytics

        </h1>

        <p className="text-muted-foreground mt-2">

          HR recruitment insights and ATS analytics

        </p>

      </div>

      {/* TOP STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Candidates */}

        <div className="border rounded-2xl p-6 bg-white">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">

                Total Candidates

              </p>

              <h2 className="text-4xl font-bold mt-3">

                {candidates.length}

              </h2>

            </div>

            <Users className="w-12 h-12 text-blue-600" />

          </div>

        </div>

        {/* Jobs */}

        <div className="border rounded-2xl p-6 bg-white">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">

                Jobs Created

              </p>

              <h2 className="text-4xl font-bold mt-3">

                {jobs.length}

              </h2>

            </div>

            <Briefcase className="w-12 h-12 text-purple-600" />

          </div>

        </div>

        {/* Shortlisted */}

        <div className="border rounded-2xl p-6 bg-white">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">

                Shortlisted

              </p>

              <h2 className="text-4xl font-bold mt-3 text-green-600">

                {shortlisted}

              </h2>

            </div>

            <CheckCircle className="w-12 h-12 text-green-600" />

          </div>

        </div>

        {/* Rejected */}

        <div className="border rounded-2xl p-6 bg-white">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">

                Rejected

              </p>

              <h2 className="text-4xl font-bold mt-3 text-red-600">

                {rejected}

              </h2>

            </div>

            <XCircle className="w-12 h-12 text-red-600" />

          </div>

        </div>

      </div>



<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

  <div className="border rounded-2xl p-6 bg-white">
    <p className="text-gray-500">
      Interview Scheduled
    </p>
    <h2 className="text-4xl font-bold mt-3 text-blue-600">
      {interviewScheduled}
    </h2>
  </div>

  <div className="border rounded-2xl p-6 bg-white">
    <p className="text-gray-500">
      Completed Interviews
    </p>
    <h2 className="text-4xl font-bold mt-3 text-green-600">
      {completedInterviews}
    </h2>
  </div>

  <div className="border rounded-2xl p-6 bg-white">
    <p className="text-gray-500">
      Selected Candidates
    </p>
    <h2 className="text-4xl font-bold mt-3 text-emerald-600">
      {selectedCandidates}
    </h2>
  </div>

  <div className="border rounded-2xl p-6 bg-white">
    <p className="text-gray-500">
      Cancelled Interviews
    </p>
    <h2 className="text-4xl font-bold mt-3 text-red-600">
      {cancelledInterviews}
    </h2>
  </div>

</div>



      {/* ATS PERFORMANCE */}

      <div className="border rounded-2xl p-8 bg-white">

        <div className="flex items-center gap-3 mb-8">

          <BarChart3 className="w-8 h-8 text-blue-600" />

          <h2 className="text-3xl font-bold">

            ATS Performance

          </h2>

        </div>

        <div className="flex flex-col items-center justify-center">

          <div className="relative w-72 h-72 flex items-center justify-center">

            <svg className="w-72 h-72 rotate-[-90deg]">

              <circle
                cx="144"
                cy="144"
                r="110"
                stroke="#e5e7eb"
                strokeWidth="20"
                fill="none"
              />

              <circle
                cx="144"
                cy="144"
                r="110"
                stroke="#2563eb"
                strokeWidth="20"
                fill="none"
                strokeDasharray="691"
                strokeDashoffset={
                  691 -
                  (691 *
                    averageScore) /
                    100
                }
                strokeLinecap="round"
              />

            </svg>

            <div className="absolute text-center">

              <div className="text-6xl font-bold text-blue-600">

                {averageScore}%

              </div>

              <div className="text-gray-500 mt-2">

                Average ATS Score

              </div>

            </div>

          </div>

        </div>

      </div>

     


{/* JOB-WISE APPLICATION TABLE */}

<div className="border rounded-2xl p-8 bg-white">

  <h2 className="text-3xl font-bold mb-8">

    Job-wise Applications

  </h2>

  <div className="overflow-x-auto">

    <table className="w-full border-collapse">

      <thead>

        <tr className="border-b bg-gray-50">

          <th className="text-left px-6 py-4">

            Job Role

          </th>

          <th className="text-center px-6 py-4">

            All Candidates

          </th>

          <th className="text-center px-6 py-4">

            Selected

          </th>

          <th className="text-center px-6 py-4">

            Shortlisted

          </th>

          <th className="text-center px-6 py-4">

            Pending

          </th>

          <th className="text-center px-6 py-4">

            Rejected

          </th>

        </tr>

      </thead>

      <tbody>

        {jobs.map((job) => {

          const allCandidates =
            candidates.filter(
              candidate =>
                candidate.jobTitle ===
                job.title
            ).length

          const shortlisted =
            candidates.filter(
              candidate =>
                candidate.jobTitle ===
                  job.title &&
                candidate.status ===
                  "Shortlisted"
            ).length

          const pending =
            candidates.filter(
              candidate =>
                candidate.jobTitle ===
                  job.title &&
                candidate.status ===
                  "Pending"
            ).length

          const rejected =
            candidates.filter(
              candidate =>
                candidate.jobTitle ===
                  job.title &&
                candidate.status ===
                  "Rejected"
            ).length

         const selected =
  candidates.filter(
    candidate =>
      candidate.jobTitle ===
        job.title &&
      candidate.status ===
        "Selected"
  ).length

          return (

            <tr
              key={job._id}
              className="border-b hover:bg-gray-50"
            >

              {/* JOB TITLE */}

              <td className="px-6 py-5 font-semibold">

                {job.title}

              </td>

              {/* ALL */}

              <td className="text-center px-6 py-5 font-medium">

                {allCandidates}

              </td>

              {/* SELECTED */}

              <td className="text-center px-6 py-5 text-blue-600 font-bold">

                {selected}

              </td>

              {/* SHORTLISTED */}

              <td className="text-center px-6 py-5 text-green-600 font-bold">

                {shortlisted}

              </td>

              {/* PENDING */}

              <td className="text-center px-6 py-5 text-yellow-600 font-bold">

                {pending}

              </td>

              {/* REJECTED */}

              <td className="text-center px-6 py-5 text-red-600 font-bold">

                {rejected}

              </td>

            </tr>
          )
        })}

      </tbody>

    </table>

  </div>

</div>







      {/* TOP CANDIDATES */}

      <div className="border rounded-2xl p-8 bg-white">

        <div className="flex items-center gap-3 mb-8">

          <Trophy className="w-8 h-8 text-yellow-600" />

          <h2 className="text-3xl font-bold">

            Top Candidates

          </h2>

        </div>

        <div className="space-y-4">

          {topCandidates.map(
            (candidate, index) => (

              <div
                key={
                  candidate._id
                }
                className="border rounded-xl p-5 flex items-center justify-between"
              >

                <div>

                  <h3 className="text-xl font-semibold">

                    #{index + 1}
                    {" "}
                    {candidate.candidateName}

                  </h3>

                  <p className="text-gray-500 mt-1">

                    {candidate.jobTitle}

                  </p>

                </div>

                <div className="text-4xl font-bold text-green-600">

                  {candidate.matchScore}%

                </div>

              </div>
            )
          )}

        </div>

      </div>

      {/* SCORE DISTRIBUTION */}

      <div className="border rounded-2xl p-8 bg-white">

        <h2 className="text-3xl font-bold mb-8">

          ATS Score Distribution

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="border rounded-2xl p-6 bg-green-50">

            <h3 className="text-xl font-bold text-green-700">

              High Match

            </h3>

            <p className="text-5xl font-bold mt-4">

              {highScores}

            </p>

            <p className="text-gray-500 mt-2">

              70% and above

            </p>

          </div>

          <div className="border rounded-2xl p-6 bg-yellow-50">

            <h3 className="text-xl font-bold text-yellow-700">

              Medium Match

            </h3>

            <p className="text-5xl font-bold mt-4">

              {mediumScores}

            </p>

            <p className="text-gray-500 mt-2">

              50% to 69%

            </p>

          </div>

          <div className="border rounded-2xl p-6 bg-red-50">

            <h3 className="text-xl font-bold text-red-700">

              Low Match

            </h3>

            <p className="text-5xl font-bold mt-4">

              {lowScores}

            </p>

            <p className="text-gray-500 mt-2">

              Below 50%

            </p>

          </div>

        </div>

      </div>

    </div>
  )
}