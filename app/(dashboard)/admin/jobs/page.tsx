'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

import {
  Briefcase,
  Plus,
  MapPin,
  Clock,
} from 'lucide-react'
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Card, CardContent } from '@/components/ui/card'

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

export default function JobsPage() {
  const [jobs, setJobs] =
    useState<Job[]>([])

  const fetchJobs = async () => {
    try {
      const response =
        await fetch(
          'http://127.0.0.1:8000/jobs'
        )

      const data =
        await response.json()

      setJobs(data)

    } catch (error) {

      console.error(
        'Failed to fetch jobs',
        error
      )
    }
  }


const handleDelete =
  async (jobId: string) => {

    try {

      const response =
        await fetch(
          `http://127.0.0.1:8000/jobs/${jobId}`,
          {
            method: "DELETE"
          }
        )

      if (!response.ok) {

        throw new Error(
          "Failed to delete job"
        )

      }

      fetchJobs()

      toast.success(
        "Job deleted successfully"
      )

    } catch (error) {

      console.error(error)

      toast.error(
        "Failed to delete job"
      )

    }
}


  useEffect(() => {
    fetchJobs()
  }, [])



  

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Job Management
          </h1>

          <p className="text-muted-foreground mt-2">
            Manage all recruitment job roles
          </p>

        </div>

        <Link href="/admin/jobs/create">

          <button className="bg-black text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:opacity-90 transition">

            <Plus className="w-5 h-5" />

            Create Job

          </button>

        </Link>

      </div>

      {/* Empty state */}

      {jobs.length === 0 && (

        <Card>

          <CardContent className="p-16 flex flex-col items-center justify-center text-center">

            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">

              <Briefcase className="w-10 h-10 text-gray-500" />

            </div>

            <h2 className="text-2xl font-bold">
              No Jobs Created
            </h2>

            <p className="text-muted-foreground mt-3 max-w-md">

              Start by creating your first job role
              for candidate recruitment and ATS
              analysis.

            </p>

            <Link
              href="/admin/jobs/create"
              className="mt-6"
            >

              <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">

                Create First Job

              </button>

            </Link>

          </CardContent>

        </Card>

      )}

      {/* Jobs Table */}

      {jobs.length > 0 && (

        <div className="bg-white border rounded-2xl p-6">

          <div className="mb-6">

            <h2 className="text-2xl font-bold">
              Active Job Roles
            </h2>

            <p className="text-muted-foreground mt-1">
              All available recruitment positions
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-4">
                    Job Role
                  </th>

                  <th className="text-left py-4">
                    Qualification
                  </th>

                  <th className="text-left py-4">
                    Location
                  </th>

                  <th className="text-left py-4">
                  Experience
                  </th>

                  <th className=" py-4">
                    Created
                  </th>

                  <th className="text-left py-4">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {jobs.map((job) => (

                  <tr
                    key={job._id || job.id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    {/* Job Title */}

                    <td className="py-5">

                      <div>

                        <p className="font-semibold text-lg">

                          {job.title}

                        </p>

                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">

                          {job.description}

                        </p>

                      </div>

                    </td>

                    {/* Qualification */}

                    <td className="py-5">

                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                        {job.qualification ||
                          'Not Available'}

                      </span>

                    </td>

                    {/* Location */}

                    <td className="py-5">

                      <div className="flex items-center gap-2 text-muted-foreground">

                        <MapPin className="w-4 h-4" />

                        {job.location}

                      </div>

                    </td>

                    {/* Experience */}

                    <td className="py-5">

                      <div className="flex items-center gap-2 text-muted-foreground">

                        <Clock className="w-4 h-4" />

                        {job.experience}

                      </div>

                    </td>

                    {/* Date */}

                    <td className="py-5 text-muted-foreground">

                      {job.createdAt}

                    </td>

                    {/* Actions */}

                   <td className="py-5">

  <div className="flex items-center gap-2">

    <Link
      href={`/admin/jobs/${job._id || job.id}`}
    >
      <button className="border px-4 py-2 rounded-lg hover:bg-muted transition">
        View
      </button>
    </Link>

    <Link
      href={`/admin/jobs/update/${job._id || job.id}`}
    >
      <button className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition">
        Update
      </button>
    </Link>

   <AlertDialog>

  <AlertDialogTrigger asChild>

    <button
      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
    >
      Delete
    </button>

  </AlertDialogTrigger>

  <AlertDialogContent>

    <AlertDialogHeader>

      <AlertDialogTitle>
        Delete Job
      </AlertDialogTitle>

      <AlertDialogDescription>
        Are you sure you want to delete this job?
        This action cannot be undone.
      </AlertDialogDescription>

    </AlertDialogHeader>

    <AlertDialogFooter>

      <AlertDialogCancel>
        Cancel
      </AlertDialogCancel>

      <AlertDialogAction
        onClick={() =>
          handleDelete(
            (job._id || job.id) as string
          )
        }
      >
        Delete
      </AlertDialogAction>

    </AlertDialogFooter>

  </AlertDialogContent>

</AlertDialog>
  </div>

</td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>
  )
}