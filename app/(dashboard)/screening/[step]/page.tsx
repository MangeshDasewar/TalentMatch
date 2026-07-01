'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { ResumeUpload } from '@/components/resume-upload'
import { JobDescription } from '@/components/job-description'
import { ResultsDashboard } from '@/components/results-dashboard'
import { Button } from '@/components/ui/button'

interface ScreeningPageProps {
  params: Promise<{ step: string }>
}

export default function ScreeningPage({ params }: ScreeningPageProps) {
  const { step } = use(params)
  const stepNum = parseInt(step)
  const router = useRouter()

  const handleNext = () => {
    if (stepNum < 3) {
      router.push(`/screening/${stepNum + 1}`)
    }
  }

  const handlePrevious = () => {
    if (stepNum > 1) {
      router.push(`/screening/${stepNum - 1}`)
    }
  }

  const renderStep = () => {
    switch (stepNum) {
      case 1:
        return <ResumeUpload onNext={handleNext} />
      case 2:
        return <JobDescription onNext={handleNext} onPrevious={handlePrevious} />
      case 3:
        return <ResultsDashboard onPrevious={handlePrevious} />
      default:
        return <ResumeUpload onNext={handleNext} />
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {renderStep()}
    </div>
  )
}
