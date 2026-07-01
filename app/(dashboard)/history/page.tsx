'use client'

import { useState, useEffect } from 'react'

import { useRouter } from 'next/navigation'

import { HistoryTable } from '@/components/history-table'

import { HistoryEmpty } from '@/components/history-empty'

import { HistoryFilters } from '@/components/history-filters'
import { toast } from "sonner"

interface HistoryItem {
  _id: string
  id: string
  date: string
  candidateName: string
  jobTitle: string
  matchScore: number
  status?: string
  matchedSkills: string[]
  missingSkills: string[]
  recommendedSkills: string[]
  summary: string
}

export default function HistoryPage() {

  const [items, setItems] =
    useState<HistoryItem[]>([])

  const [filteredItems, setFilteredItems] =
    useState<HistoryItem[]>([])

  const [searchTerm, setSearchTerm] =
    useState('')

  const [filterScore, setFilterScore] =
    useState<
      'all' |
      'high' |
      'medium' |
      'low'
    >('all')

  const [isLoading, setIsLoading] =
    useState(true)

  const router = useRouter()

  // =========================
  // FETCH CANDIDATES
  // =========================

  useEffect(() => {

    const fetchCandidates =
      async () => {

        try {

          const response =
            await fetch(
              'http://127.0.0.1:8000/candidates'
            )

          const data =
            await response.json()

          setItems(data)

        } catch (error) {

          console.error(
            'Failed to fetch candidates',
            error
          )

        } finally {

          setIsLoading(false)

        }
      }

    fetchCandidates()

  }, [])

  // =========================
  // FILTERS
  // =========================

  useEffect(() => {

    let filtered = items

    // SEARCH FILTER

    if (searchTerm) {

      filtered = filtered.filter(
        item =>

          item.candidateName
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            ) ||

          item.jobTitle
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            )
      )
    }

    // SCORE FILTER

    if (
      filterScore !== 'all'
    ) {

      filtered = filtered.filter(
        item => {

          if (
            filterScore === 'high'
          ) {

            return (
              item.matchScore >= 70
            )
          }

          if (
            filterScore === 'medium'
          ) {

            return (
              item.matchScore >= 50 &&
              item.matchScore < 70
            )
          }

          if (
            filterScore === 'low'
          ) {

            return (
              item.matchScore < 50
            )
          }

          return true
        }
      )
    }

    setFilteredItems(filtered)

  }, [
    items,
    searchTerm,
    filterScore,
  ])



  // =========================
  // VIEW DETAILS
  // =========================

 const handleViewDetails =
  (item: any) => {

    router.push(
      `/history/${item.id}`
    )
}


// =========================
  // ScheduleInterview
  // =========================
  

const handleScheduleInterview =
  (item: HistoryItem) => {

    sessionStorage.setItem(
      'selectedCandidate',
      JSON.stringify(item)
    )

    router.push(
      '/admin/interviews/create'
    )
}



  // =========================
  // DELETE
  // =========================

  const handleDelete = async (
  id: string
) => {

  try {

    const response = await fetch(
      `http://127.0.0.1:8000/candidates/${id}`,
      {
        method: "DELETE"
      }
    )

    if (!response.ok) {

      throw new Error(
        "Failed to delete candidate"
      )

    }

    setItems(
      prev =>
        prev.filter(
          item =>
            String(item.id) !== id
        )
    )

    toast.success(
      "Candidate deleted successfully"
    )

  } catch (error) {

    toast.error(
      "Failed to delete candidate"
    )

  }
}

  // =========================
  // LOADING
  // =========================

  if (isLoading) {

    return (

      <div className="space-y-8">

        <div className="h-40 rounded-lg bg-muted/30 animate-pulse" />

        <div className="h-40 rounded-lg bg-muted/30 animate-pulse" />

      </div>
    )
  }

  // =========================
  // EMPTY
  // =========================

  if (items.length === 0) {

    return <HistoryEmpty />
  }

  return (

    <div className="space-y-8">

      <HistoryFilters
        searchTerm={searchTerm}
        onSearchChange={
          setSearchTerm
        }
        filterScore={filterScore}
        onFilterChange={
          setFilterScore
        }
        totalCount={items.length}
        filteredCount={
          filteredItems.length
        }
      />

      <HistoryTable
  items={filteredItems}
  onViewDetails={
    handleViewDetails
  }
  onDelete={
    handleDelete
  }
  onScheduleInterview={
    handleScheduleInterview
  }
/>

    </div>
  )
}