"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"
import { useRouter, useParams } from "next/navigation"

import {
  Briefcase,
  Building2,
  MapPin,
  Clock,
  FileText,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"

export default function UpdateJobPage() {

  const router = useRouter()

  const params = useParams()

  const jobId = params.id as string

  const [title, setTitle] =
    useState("")

  const [qualification, setQualification] =
    useState("")

  const [location, setLocation] =
    useState("")

  const [experience, setExperience] =
    useState("")

  const [description, setDescription] =
    useState("")

  const [loading, setLoading] =
    useState(true)

  // =========================
  // FETCH JOB DATA
  // =========================

  useEffect(() => {

    const fetchJob = async () => {

      try {

        const response =
          await fetch(
            `http://127.0.0.1:8000/jobs/${jobId}`
          )

        const data =
          await response.json()

        setTitle(
          data.title || ""
        )

        setQualification(
          data.qualification || ""
        )

        setLocation(
          data.location || ""
        )

        setExperience(
          data.experience || ""
        )

        setDescription(
          data.description || ""
        )

      } catch (error) {

        console.error(
          "Failed to fetch job",
          error
        )

      } finally {

        setLoading(false)

      }
    }

    if (jobId) {

      fetchJob()

    }

  }, [jobId])

  // =========================
  // UPDATE JOB
  // =========================

  const handleUpdateJob =
    async () => {

      if (
        !title ||
        !qualification ||
        !location ||
        !experience ||
        !description
      ) {

        toast.error(
  "Please fill all fields"
)

        return
      }

      const updatedJob = {

        title,

        qualification,

        location,

        experience,

        description,
      }

      try {

        await fetch(
          `http://127.0.0.1:8000/jobs/${jobId}`,
          {
            method: "PUT",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              updatedJob
            ),
          }
        )

        toast.success(
  "Job updated successfully!"
)

        router.push(
          "/admin/jobs"
        )

      } catch (error) {

        console.error(error)

        toast.error(
  "Failed to update job"
)
      }
    }

  if (loading) {

    return (

      <div className="p-8">

        Loading job details...

      </div>
    )
  }

  return (

    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold">

          Update Job

        </h1>

        <p className="text-muted-foreground mt-2">

          Modify job information

        </p>

      </div>

      <Card>

        <CardContent className="p-8 space-y-8">

          {/* Job Title */}

          <div>

            <label className="font-semibold text-lg flex items-center gap-2 mb-3">

              <Briefcase className="w-5 h-5" />

              Job Title

            </label>

            <input
              type="text"
              value={title}
              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

          {/* Qualification */}

          <div>

            <label className="font-semibold text-lg flex items-center gap-2 mb-3">

              <Building2 className="w-5 h-5" />

              Qualification

            </label>

            <input
              type="text"
              value={qualification}
              onChange={(e) =>
                setQualification(
                  e.target.value
                )
              }
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

          {/* Location */}

          <div>

            <label className="font-semibold text-lg flex items-center gap-2 mb-3">

              <MapPin className="w-5 h-5" />

              Location

            </label>

            <input
              type="text"
              value={location}
              onChange={(e) =>
                setLocation(
                  e.target.value
                )
              }
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

          {/* Experience */}

          <div>

            <label className="font-semibold text-lg flex items-center gap-2 mb-3">

              <Clock className="w-5 h-5" />

              Experience Required

            </label>

            <input
              type="text"
              value={experience}
              onChange={(e) =>
                setExperience(
                  e.target.value
                )
              }
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

          {/* Description */}

          <div>

            <label className="font-semibold text-lg flex items-center gap-2 mb-3">

              <FileText className="w-5 h-5" />

              Job Description

            </label>

            <textarea
              rows={10}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black resize-none"
            />

          </div>

          {/* Buttons */}

          <div className="flex gap-4">

            <button
              onClick={
                handleUpdateJob
              }
              className="bg-amber-500 text-white px-6 py-3 rounded-xl hover:bg-amber-600 transition"
            >

              Update Job

            </button>

            <button
              onClick={() =>
                router.push(
                  "/admin/jobs"
                )
              }
              className="border px-6 py-3 rounded-xl hover:bg-muted transition"
            >

              Cancel

            </button>

          </div>

        </CardContent>

      </Card>

    </div>
  )
}