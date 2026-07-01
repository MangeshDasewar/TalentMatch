"use client"

import { useEffect, useState } from "react"

import { useRouter } from "next/navigation"

import {
  Users,
  FileText,
  CheckCircle,
  BarChart3,
  Eye,
  Trash2,
} from "lucide-react"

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
import { Card, CardContent } from "@/components/ui/card"

import { Button } from "@/components/ui/button"

interface Candidate {

  _id?: string

  id: number

  candidateName: string

  jobTitle: string

  matchScore: number

  status?: string

  date?: string
}

export default function AdminDashboardPage() {

  const router = useRouter()

  const [history, setHistory] =
    useState<Candidate[]>([])

  const [filter, setFilter] =
    useState("All")

  const [search, setSearch] =
    useState("")

  const [scoreFilter, setScoreFilter] =
    useState("All")

  // =========================
  // FETCH CANDIDATES
  // =========================

  useEffect(() => {

    const fetchCandidates =
      async () => {

        try {

          const response =
            await fetch(
              "http://127.0.0.1:8000/candidates"
            )

          const data =
            await response.json()

          const updated =
            data.map(
              (item: Candidate) => ({
                ...item,
                status:
                  item.status ||
                  "Pending",
              })
            )

          setHistory(updated)

        } catch (error) {

          console.error(error)
        }
      }

    fetchCandidates()

  }, [])


  //========================= 
  // // Update Status
  //  // ==========================
  const updateStatus = async (
  id: number,
  status: string
) => {

  try {

    await fetch(
      `http://127.0.0.1:8000/candidates/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          status
        }),
      }
    )

    setHistory(

      history.map(item =>

        item.id === id

          ? {
              ...item,
              status
            }

          : item
      )

    )

    toast.success(
      `Candidate marked as ${status}`
    )

  } catch (error) {

    console.error(error)

    toast.error(
      "Failed to update status"
    )

  }

}
  // =========================
  // FILTERS
  // =========================

  const filteredCandidates =
    history.filter((item) => {

      const statusMatch =
        filter === "All"
          ? true
          : item.status === filter

      const searchMatch =
        item.candidateName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        item.jobTitle
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      let scoreMatch = true

      if (scoreFilter === "70+") {

        scoreMatch =
          item.matchScore >= 70

      } else if (
        scoreFilter === "50+"
      ) {

        scoreMatch =
          item.matchScore >= 50

      } else if (
        scoreFilter ===
        "Below 50"
      ) {

        scoreMatch =
          item.matchScore < 50
      }

      return (
        statusMatch &&
        searchMatch &&
        scoreMatch
      )
    })

  // =========================
  // STATS
  // =========================

  const totalScreenings =
    history.length

  const shortlisted =
    history.filter(
      item =>
        item.status ===
        "Shortlisted"
    ).length

  const averageScore =
    history.length > 0
      ? Math.round(
          history.reduce(
            (acc, item) =>
              acc +
              item.matchScore,
            0
          ) / history.length
        )
      : 0

  const totalRoles =
    new Set(
      history.map(
        item => item.jobTitle
      )
    ).size

  // =========================
  // DELETE
  // =========================

 const handleDelete = async (
  id: number
) => {

  try {

    const response =
      await fetch(
        `http://127.0.0.1:8000/candidates/${id}`,
        {
          method: "DELETE",
        }
      )

    if (!response.ok) {

      throw new Error()

    }

    setHistory(
      history.filter(
        item =>
          item.id !== id
      )
    )

    toast.success(
      "Candidate deleted successfully"
    )

  } catch (error) {

    console.error(
      "Delete error:",
      error
    )

    toast.error(
      "Failed to delete candidate"
    )

  }
}

  // =========================
  // VIEW DETAILS
  // =========================

  const handleView =
    (id: number) => {

      router.push(
        `/history/${id}`
      )
    }

  return (

    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <h1 className="text-4xl font-bold">

          Admin Dashboard

        </h1>

        <p className="text-muted-foreground mt-2">

          Recruitment analytics overview

        </p>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Total */}

        <Card>

          <CardContent className="p-6 flex items-center justify-between">

            <div>

              <p className="text-muted-foreground text-sm">

                Total Screenings

              </p>

              <h2 className="text-4xl font-bold mt-2">

                {totalScreenings}

              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">

              <FileText className="text-blue-600 w-7 h-7" />

            </div>

          </CardContent>

        </Card>

        {/* Shortlisted */}

        <Card>

          <CardContent className="p-6 flex items-center justify-between">

            <div>

              <p className="text-muted-foreground text-sm">

                Shortlisted

              </p>

              <h2 className="text-4xl font-bold mt-2">

                {shortlisted}

              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center">

              <CheckCircle className="text-green-600 w-7 h-7" />

            </div>

          </CardContent>

        </Card>

        {/* Average */}

        <Card>

          <CardContent className="p-6 flex items-center justify-between">

            <div>

              <p className="text-muted-foreground text-sm">

                Average ATS Score

              </p>

              <h2 className="text-4xl font-bold mt-2">

                {averageScore}%

              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center">

              <BarChart3 className="text-yellow-600 w-7 h-7" />

            </div>

          </CardContent>

        </Card>

        {/* Roles */}

        <Card>

          <CardContent className="p-6 flex items-center justify-between">

            <div>

              <p className="text-muted-foreground text-sm">

                Active Job Roles

              </p>

              <h2 className="text-4xl font-bold mt-2">

                {totalRoles}

              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center">

              <Users className="text-purple-600 w-7 h-7" />

            </div>

          </CardContent>

        </Card>

      </div>

      {/* FILTERS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search candidate or job role..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border rounded-xl px-4 py-3"
        />

        {/* STATUS */}

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
          className="border rounded-xl px-4 py-3"
        >

          <option>All</option>

          <option>Shortlisted</option>

          <option>Rejected</option>

          <option>Pending</option>

        </select>

        {/* SCORE */}

        <select
          value={scoreFilter}
          onChange={(e) =>
            setScoreFilter(
              e.target.value
            )
          }
          className="border rounded-xl px-4 py-3"
        >

          <option>All</option>

          <option>70+</option>

          <option>50+</option>

          <option>Below 50</option>

        </select>

      </div>

      {/* TABLE */}

      <div className="border rounded-2xl overflow-hidden bg-white">

        <table className="w-full">

          <thead className="bg-gray-50 border-b">

            <tr>

              <th className="text-left px-6 py-4">

                Candidate

              </th>

              <th className="text-left px-6 py-4">

                Job Role

              </th>

              <th className="text-left px-6 py-4">

                ATS Score

              </th>

              <th className="text-left px-6 py-4">

                Status

              </th>

              <th className="text-left px-6 py-4">

                Actions

              </th>

            </tr>

          </thead>

          <tbody>

            {filteredCandidates.map(
              (candidate) => (

                <tr
                  key={
                    candidate._id ||
                    candidate.id
                  }
                  className="border-b"
                >

                  {/* NAME */}

                  <td className="px-6 py-4">

                    <div className="font-medium">

                      {
                        candidate.candidateName
                      }

                    </div>

                  </td>

                  {/* JOB */}

                  <td className="px-6 py-4">

                    {
                      candidate.jobTitle
                    }

                  </td>

                  {/* SCORE */}

                  <td className="px-6 py-4">

                    <span
                      className={`font-bold ${
                        candidate.matchScore >= 70
                          ? "text-green-600"
                          : candidate.matchScore >= 50
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >

                      {
                        candidate.matchScore
                      }%

                    </span>

                  </td>

                 {/* STATUS */}

<td className="px-6 py-4">

  <select
    value={
      candidate.status ||
      "Pending"
    }

    onChange={(e) =>
      updateStatus(
        candidate.id,
        e.target.value
      )
    }

    className="border rounded-lg px-3 py-2"
  >

    <option value="Pending">
      Pending
    </option>

    <option value="Shortlisted">
      Shortlisted
    </option>

    <option value="Selected">
      Selected
    </option>

    <option value="Rejected">
      Rejected
    </option>

  </select>

</td>

                  {/* ACTIONS */}

                  <td className="px-6 py-4 flex gap-2">

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        handleView(
                          candidate.id
                        )
                      }
                    >

                      <Eye className="w-4 h-4 mr-1" />

                      View

                    </Button>

                    <AlertDialog>

  <AlertDialogTrigger asChild>

    <Button
      size="sm"
      variant="destructive"
    >

      <Trash2 className="w-4 h-4 mr-1" />

      Delete

    </Button>

  </AlertDialogTrigger>

  <AlertDialogContent>

    <AlertDialogHeader>

      <AlertDialogTitle>
        Delete Candidate
      </AlertDialogTitle>

      <AlertDialogDescription>
        Are you sure you want to delete this candidate?
      </AlertDialogDescription>

    </AlertDialogHeader>

    <AlertDialogFooter>

      <AlertDialogCancel>
        Cancel
      </AlertDialogCancel>

      <AlertDialogAction
        onClick={() =>
          handleDelete(
            candidate.id
          )
        }
      >
        Delete
      </AlertDialogAction>

    </AlertDialogFooter>

  </AlertDialogContent>

</AlertDialog>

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