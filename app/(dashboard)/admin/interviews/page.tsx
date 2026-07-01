'use client'

import { useEffect, useState } from 'react'

import { toast } from "sonner"

interface Interview {
  _id: string
  candidateName: string
  jobTitle: string
  interviewDate: string
  interviewTime: string
  mode: string
  interviewer: string
  status: string
}

export default function InterviewsPage() {

  const [interviews, setInterviews] =
    useState<Interview[]>([])

  const fetchInterviews =
    async () => {

      const response =
        await fetch(
          'http://127.0.0.1:8000/interviews'
        )

      const data =
        await response.json()

      setInterviews(data)
    }

  useEffect(() => {

    fetchInterviews()

  }, [])

const updateStatus = async (
  id: string,
  status: string
) => {

  const response =
    await fetch(
      `http://127.0.0.1:8000/interviews/${id}/status?status=${status}`,
      {
        method: 'PUT'
      }
    )

  const data =
    await response.json()

  if (data.emailSent) {

    toast.success(
      `${status} email sent successfully`
    )

  } else {

    toast.success(
      `Status updated to ${status}`
    )

  }

  fetchInterviews()
}



  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-4xl font-bold">

          Interviews

        </h1>

        <p className="text-muted-foreground">

          Manage scheduled interviews

        </p>

      </div>

      <div className="bg-white border rounded-2xl overflow-hidden">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">
                Candidate
              </th>

              <th className="p-4 text-left">
                Job
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Time
              </th>

              <th className="p-4 text-left">
                Mode
              </th>

              <th className="p-4 text-left">
                Interviewer
              </th>

              <th className="p-4 text-left">
                Status
              </th>
 
<th className="p-4 text-left">
  Actions
</th>

            </tr>

          </thead>

          <tbody>

            {interviews.map(
              interview => (

                <tr
                  key={
                    interview._id
                  }
                  className="border-b"
                >

                  <td className="p-4">

                    {
                      interview.candidateName
                    }

                  </td>

                  <td className="p-4">

                    {
                      interview.jobTitle
                    }

                  </td>

                  <td className="p-4">

                    {
                      interview.interviewDate
                    }

                  </td>

                  <td className="p-4">

                    {
                      interview.interviewTime
                    }

                  </td>

                  <td className="p-4">

                    {
                      interview.mode
                    }

                  </td>

                  <td className="p-4">

                    {
                      interview.interviewer
                    }

                  </td>

                  <td className="p-4">

                    <span
  className={`px-3 py-1 rounded-full
    ${
      interview.status === 'Completed'
        ? 'bg-green-100 text-green-700'
        : interview.status === 'Cancelled'
        ? 'bg-red-100 text-red-700'
        : interview.status === 'Selected'
        ? 'bg-emerald-100 text-emerald-700'
        : interview.status === 'Rejected'
        ? 'bg-rose-100 text-rose-700'
        : 'bg-blue-100 text-blue-700'
    }
  `}
>
  {interview.status}
</span>

                  </td>


<td className="p-4">

  {interview.status ===
    'Scheduled' && (

    <div className="flex gap-2">

      <button
        onClick={() =>
          updateStatus(
            interview._id,
            'Completed'
          )
        }
        className="px-3 py-1 bg-green-500 text-white rounded"
      >

        Complete

      </button>

      <button
        onClick={() =>
          updateStatus(
            interview._id,
            'Cancelled'
          )
        }
        className="px-3 py-1 bg-red-500 text-white rounded"
      >

        Cancel

      </button>

    </div>
  )}

  {interview.status ===
    'Completed' && (

    <div className="flex gap-2">

      <button
        onClick={() =>
          updateStatus(
            interview._id,
            'Selected'
          )
        }
        className="px-3 py-1 bg-emerald-600 text-white rounded"
      >

        Select

      </button>

      <button
        onClick={() =>
          updateStatus(
            interview._id,
            'Rejected'
          )
        }
        className="px-3 py-1 bg-rose-600 text-white rounded"
      >

        Reject

      </button>

    </div>
  )}

  {(interview.status ===
    'Selected' ||

    interview.status ===
    'Rejected' ||

    interview.status ===
    'Cancelled') && (

    <span className="text-gray-500">

      Finalized

    </span>
  )}

</td>



                </tr>
              )
            )}
            

          </tbody>

        </table>

      </div>

    </div>
  )
}