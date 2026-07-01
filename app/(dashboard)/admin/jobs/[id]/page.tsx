'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

import {
  Briefcase,
  MapPin,
  Clock,
  Building2,
  Users,
  Upload,
} from 'lucide-react'

import Link from 'next/link'

interface Job {
  _id?: string
  id?: string
  title: string
  qualification?: string
  location: string
  experience: string
  description: string
  createdAt: string
}

interface Candidate {
  id: number
  candidateName: string
  jobTitle: string
  matchScore: number
  status: string
  date: string
}

export default function JobDetailsPage() {

  const params = useParams()

  const router = useRouter()

  const [job, setJob] =
    useState<Job | null>(null)

  const [candidates, setCandidates] =
    useState<Candidate[]>([])

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {

    const fetchData =
      async () => {

        try {

          const response =
            await fetch(
              'http://127.0.0.1:8000/jobs'
            )

          const jobs =
            await response.json()

          const foundJob =
            jobs.find(
              (j: Job) =>
                (j._id || j.id)
                  ?.toString() ===
                params.id
            )

          setJob(foundJob || null)

          const history =
            JSON.parse(
              localStorage.getItem(
                'screeningHistory'
              ) || '[]'
            )

          const filteredCandidates =
            history.filter(
              (candidate: Candidate) =>
                candidate.jobTitle ===
                foundJob?.title
            )

          setCandidates(
            filteredCandidates
          )

        } catch (error) {

          console.log(error)

        } finally {

          setLoading(false)
        }
      }

    fetchData()

  }, [params.id])

  if (loading) {

    return (
      <div className="text-center py-20">

        Loading...

      </div>
    )
  }

  if (!job) {

    return (

      <div className="text-center py-20">

        <h2 className="text-3xl font-bold">

          Job Not Found

        </h2>

      </div>

    )
  }

  return (

    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">

            {job.title}

          </h1>

          <p className="text-muted-foreground mt-2">

            Recruitment management workspace

          </p>

        </div>

        <button
          onClick={() =>
            router.push('/screening/1')
          }
          className="bg-black text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >

          <Upload className="w-5 h-5" />

          Upload Candidate

        </button>

      </div>

      <div className="bg-white border rounded-2xl p-8">

        <div className="flex items-center gap-3 mb-6">

          <Briefcase className="w-7 h-7" />

          <h2 className="text-2xl font-bold">

            Job Information

          </h2>

        </div>

        <div className="grid grid-cols-3 gap-6">

          <div className="border rounded-xl p-5">

            <Building2 className="w-5 h-5 text-blue-600 mb-2" />

            <p className="font-semibold">

              Qualification

            </p>

            <p>

              {job.qualification ||
                'Not Available'}

            </p>

          </div>

          <div className="border rounded-xl p-5">

            <MapPin className="w-5 h-5 text-red-600 mb-2" />

            <p className="font-semibold">

              Location

            </p>

            <p>

              {job.location}

            </p>

          </div>

          <div className="border rounded-xl p-5">

            <Clock className="w-5 h-5 text-yellow-600 mb-2" />

            <p className="font-semibold">

              Experience

            </p>

            <p>

              {job.experience}

            </p>

          </div>

        </div>

        <div className="mt-8">

          <h3 className="text-xl font-bold mb-4">

            Job Description

          </h3>

          <div className="border rounded-xl p-6 bg-gray-50 whitespace-pre-line">

            {job.description}

          </div>

        </div>

      </div>

    </div>
  )
}