'use client'

import {
  use,
  useEffect,
  useState
} from 'react'

import Link from 'next/link'

import { ArrowLeft }
from 'lucide-react'

import { Button }
from '@/components/ui/button'

import { MatchScoreChart }
from '@/components/match-score-chart'

import { SkillsAnalysis }
from '@/components/skills-analysis'

import { ResumeSummary }
from '@/components/resume-summary'

import { RankingTable }
from '@/components/ranking-table'

import { Card }
from '@/components/ui/card'

interface HistoryDetailPageProps {
  params: Promise<{
    id: string
  }>
}

interface HistoryItem {
  _id: string
  id: number
  date: string
  candidateName: string
  jobTitle: string
  matchScore: number
  matchedSkills: string[]
  missingSkills: string[]
  recommendedSkills: string[]
  summary: string
}

export default function
HistoryDetailPage({
  params
}: HistoryDetailPageProps) {

  const { id } =
    use(params)

  const [item, setItem] =
    useState<HistoryItem | null>(
      null
    )

  const [isLoading, setIsLoading] =
    useState(true)

  // =========================
  // FETCH SINGLE CANDIDATE
  // =========================

  useEffect(() => {

    const fetchCandidate =
      async () => {

        try {

          const response =
            await fetch(
              'http://127.0.0.1:8000/candidates'
            )

          const data =
            await response.json()

          const found =
            data.find(
              (candidate:
                HistoryItem
              ) =>

                candidate.id
                  .toString() === id
            )

          setItem(found || null)

        } catch (error) {

          console.error(
            error
          )

        } finally {

          setIsLoading(false)

        }
      }

    fetchCandidate()

  }, [id])

  // =========================
  // LOADING
  // =========================

  if (isLoading) {

    return (

      <div className="space-y-8">

        <div className="h-40 rounded-lg bg-muted/30 animate-pulse" />

      </div>
    )
  }

  // =========================
  // NOT FOUND
  // =========================

  if (!item) {

    return (

      <div className="text-center space-y-4">

        <h3 className="text-xl font-semibold text-foreground">

          Screening Not Found

        </h3>

        <Link href="/history">

          <Button variant="outline">

            Back to History

          </Button>

        </Link>

      </div>
    )
  }

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="space-y-4">

        <Link href="/history">

          <Button
            variant="outline"
            size="sm"
            className="gap-2"
          >

            <ArrowLeft className="w-4 h-4" />

            Back to History

          </Button>

        </Link>

        <div>

          <h3 className="text-2xl font-bold text-foreground">

            {item.candidateName}
            {" - "}
            {item.jobTitle}

          </h3>

          <p className="text-muted-foreground mt-1">

            Screened on
            {" "}
            {new Date(
              item.date
            ).toLocaleDateString()}

          </p>

        </div>

      </div>

      {/* Main */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ATS */}

        <div className="lg:col-span-1">

          <Card className="border-border h-full">

            <div className="p-6">

              <MatchScoreChart
                score={
                  item.matchScore
                }
              />

            </div>

          </Card>

        </div>

        {/* Skills */}

        <div className="lg:col-span-2">

          <SkillsAnalysis
            matched={
              item.matchedSkills
            }
            missing={
              item.missingSkills
            }
            recommended={
              item.recommendedSkills
            }
          />

        </div>

      </div>

      {/* Summary */}

      <ResumeSummary
        summary={item.summary}
      />

      {/* Ranking */}

      <RankingTable
        matchedSkills={
          item.matchedSkills
        }
        missingSkills={
          item.missingSkills
        }
        recommendedSkills={
          item.recommendedSkills
        }
      />

    </div>
  )
}