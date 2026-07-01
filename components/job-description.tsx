'use client'

import { useState, useEffect } from 'react'

import {
  Briefcase,
  Building2,
  MapPin,
  Clock,
  FileText,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface JobDescriptionProps {
  onNext: () => void
  onPrevious: () => void
}

interface Job {
  id: number
  title: string
 qualification  : string
  location: string
  experience: string
  description: string
}

export function JobDescription({
  onNext,
  onPrevious,
}: JobDescriptionProps) {

  const [job, setJob] =
    useState<Job | null>(null)

  const [isLoading, setIsLoading] =
    useState(false)

  useEffect(() => {

  const selectedJob =
    sessionStorage.getItem(
      "selectedJob"
    )

  if (
    selectedJob &&
    selectedJob !== "undefined"
  ) {

    const parsedJob =
      JSON.parse(selectedJob)

    setJob(parsedJob)

    if (
      parsedJob?.description
    ) {

      sessionStorage.setItem(
        "jobDescription",
        parsedJob.description
      )
    }
  }

}, [])

  const handleContinue = async () => {

    if (!job) return

    setIsLoading(true)

    await new Promise(resolve =>
      setTimeout(resolve, 1500)
    )

    setIsLoading(false)

    const resumeData =
      sessionStorage.getItem(
        'resumeFile'
      )

    if (resumeData) {

      sessionStorage.setItem(
        'screeningData',

        JSON.stringify({

          resume:
            JSON.parse(resumeData),

          jobDescription:
            job.description,

          jobTitle:
            job.title,

          timestamp:
            new Date().toISOString(),
        })
      )
    }

    onNext()
  }

  if (!job) {

    return (

      <div className="text-center py-20">

        <h2 className="text-3xl font-bold">
          No Job Selected
        </h2>

        <p className="text-muted-foreground mt-3">
          Please go back and select a job role.
        </p>

      </div>
    )
  }

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="space-y-2">

        <h3 className="text-3xl font-bold text-foreground">

          Selected Job Details

        </h3>

        <p className="text-muted-foreground text-lg">

          Review the selected job role before ATS analysis.

        </p>

      </div>

      {/* Job Info Card */}

      <Card className="border-border">

        <div className="p-8 space-y-8">

          {/* Title */}

          <div>

            <div className="flex items-center gap-3 mb-3">

              <Briefcase className="w-7 h-7" />

              <h2 className="text-3xl font-bold">

                {job.title}

              </h2>

            </div>

          </div>

          {/* Info Grid */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/*  qualification */}

            <div className="border rounded-2xl p-5">

              <div className="flex items-center gap-2 mb-3">

                <Building2 className="w-5 h-5 text-blue-600" />

                <p className="font-semibold">
             qualification
                </p>

              </div>

              <p className="text-muted-foreground">

                {job. qualification}

              </p>

            </div>

            {/* Location */}

            <div className="border rounded-2xl p-5">

              <div className="flex items-center gap-2 mb-3">

                <MapPin className="w-5 h-5 text-red-600" />

                <p className="font-semibold">
                  Location
                </p>

              </div>

              <p className="text-muted-foreground">

                {job.location}

              </p>

            </div>

            {/* Experience */}

            <div className="border rounded-2xl p-5">

              <div className="flex items-center gap-2 mb-3">

                <Clock className="w-5 h-5 text-yellow-600" />

                <p className="font-semibold">
                  Experience
                </p>

              </div>

              <p className="text-muted-foreground">

                {job.experience}

              </p>

            </div>

          </div>

          {/* Description */}

          <div>

            <div className="flex items-center gap-2 mb-4">

              <FileText className="w-6 h-6" />

              <h3 className="text-2xl font-bold">

                Job Description

              </h3>

            </div>

            <div className="border rounded-2xl p-6 bg-muted/30 whitespace-pre-line leading-8 text-muted-foreground">

              {job.description}

            </div>

          </div>

        </div>

      </Card>

      {/* Action Buttons */}

      <div className="flex justify-between gap-3">

        <Button
          variant="outline"
          onClick={onPrevious}
          size="lg"
          className="min-w-32"
        >

          Back

        </Button>

        <Button
          onClick={handleContinue}
          disabled={isLoading}
          size="lg"
          className="min-w-32"
        >

          {isLoading ? (

            <div className="flex items-center gap-2">

              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />

              Analyzing...

            </div>

          ) : (

            'Continue to ATS Analysis'

          )}

        </Button>

      </div>

    </div>
  )
}