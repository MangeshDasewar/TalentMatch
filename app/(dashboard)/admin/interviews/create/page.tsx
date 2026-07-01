'use client'

import { useState, useEffect } from 'react'
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function CreateInterviewPage() {

  const [candidateName, setCandidateName] =
    useState('')

  const [jobTitle, setJobTitle] =
    useState('')

  const [interviewDate, setInterviewDate] =
    useState('')

  const [interviewTime, setInterviewTime] =
    useState('')

  const [mode, setMode] =
    useState('Online')

  const [meetingLink, setMeetingLink] =
    useState('')

  const [interviewer, setInterviewer] =
    useState('')
const router = useRouter()
  useEffect(() => {

    const candidate =
      sessionStorage.getItem(
        'selectedCandidate'
      )

    if (candidate) {

      const parsed =
        JSON.parse(candidate)

      setCandidateName(
        parsed.candidateName
      )

      setJobTitle(
        parsed.jobTitle
      )
    }

  }, [])

  const handleSchedule = async () => {

  try {

    const response =
      await fetch(
        'http://127.0.0.1:8000/interviews',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json'
          },

          body: JSON.stringify({

            candidateName,

            jobTitle,

            interviewDate,

            interviewTime,

            mode,

            meetingLink,

            interviewer,

            status:
              'Scheduled'
          })
        }
      )

    const data =
      await response.json()

    if (data.emailSent) {

  toast.success(
    "Interview scheduled and email sent successfully"
  )

} else {

  toast.warning(
    "Interview scheduled but email was not sent"
  )

}

    router.push(
      "/admin/interviews"
    )

  } catch (error) {

    console.error(error)

    toast.error(
      "Failed to schedule interview"
    )

  }
}
  return (

    <div className="max-w-3xl mx-auto">

      <div className="bg-white rounded-2xl border p-8">

        <h1 className="text-3xl font-bold mb-8">

          Schedule Interview

        </h1>

        <div className="space-y-5">

          <input
            value={candidateName}
            readOnly
            className="w-full border rounded-xl p-3"
          />

          <input
            value={jobTitle}
            readOnly
            className="w-full border rounded-xl p-3"
          />

          <input
            type="date"
            value={interviewDate}
            onChange={(e)=>
              setInterviewDate(
                e.target.value
              )
            }
            className="w-full border rounded-xl p-3"
          />

          <input
            type="time"
            value={interviewTime}
            onChange={(e)=>
              setInterviewTime(
                e.target.value
              )
            }
            className="w-full border rounded-xl p-3"
          />

          <select
            value={mode}
            onChange={(e)=>
              setMode(
                e.target.value
              )
            }
            className="w-full border rounded-xl p-3"
          >

            <option>
              Online
            </option>

            <option>
              Offline
            </option>

          </select>

          <input
            placeholder="Meeting Link"
            value={meetingLink}
            onChange={(e)=>
              setMeetingLink(
                e.target.value
              )
            }
            className="w-full border rounded-xl p-3"
          />

          <input
            placeholder="Interviewer Name"
            value={interviewer}
            onChange={(e)=>
              setInterviewer(
                e.target.value
              )
            }
            className="w-full border rounded-xl p-3"
          />

          <button
            onClick={
              handleSchedule
            }
            className="w-full bg-black text-white py-3 rounded-xl"
          >

            Schedule Interview

          </button>

        </div>

      </div>

    </div>
  )
}