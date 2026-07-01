'use client'

import { useEffect, useState } from 'react'

interface EmailLog {
  _id: string
  candidateName: string
  email: string
  jobTitle: string
  emailType: string
  status: string
  sentAt: string
}

export default function EmailHistoryPage() {

  const [logs, setLogs] =
    useState<EmailLog[]>([])

  useEffect(() => {

    fetch(
      'http://127.0.0.1:8000/email-history'
    )
      .then(res => res.json())
      .then(data => setLogs(data))

  }, [])

  return (

    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold">
          Email History
        </h1>

        <p className="text-muted-foreground mt-2">
          Track all emails sent to candidates
        </p>

      </div>

      <div className="bg-card border rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="border-b">

            <tr>

              <th className="p-4 text-left">
                Candidate
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Job
              </th>

              <th className="p-4 text-left">
                Type
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Date
              </th>

            </tr>

          </thead>

          <tbody>

            {logs.map((log) => (

              <tr
                key={log._id}
                className="border-b"
              >

                <td className="p-4">
                  {log.candidateName}
                </td>

                <td className="p-4">
                  {log.email}
                </td>

                <td className="p-4">
                  {log.jobTitle}
                </td>

                <td className="p-4">
                  {log.emailType}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm
                    ${
                      log.status === 'Sent'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >

                    {log.status}

                  </span>

                </td>

                <td className="p-4">
                  {log.sentAt}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  )
}