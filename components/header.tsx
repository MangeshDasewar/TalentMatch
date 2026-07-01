'use client'

import { usePathname } from 'next/navigation'
import { StepIndicator } from './step-indicator'

export function Header() {
  const pathname = usePathname()

  // Determine current section and step
  const isScreening = pathname.startsWith('/screening')
  const isHistory = pathname.startsWith('/history')

  // Extract step from URL (e.g., /screening/1, /screening/2, /screening/3)
  const stepMatch = pathname.match(/\/screening\/(\d+)/)
  const currentStep = stepMatch ? parseInt(stepMatch[1]) : null

  return (
    <header className="border-b border-border bg-white h-20 flex items-center px-8 shadow-sm">
      <div className="flex-1 flex items-center justify-between">
        <div>
          {isScreening && currentStep && (
            <div>
              <h2 className="text-2xl font-bold text-foreground">Resume Screening</h2>
              <p className="text-sm text-muted-foreground">Step {currentStep} of 3</p>
            </div>
          )}
          {isHistory && (
            <div>
              <h2 className="text-2xl font-bold text-foreground">Screening History</h2>
              <p className="text-sm text-muted-foreground">View and manage past screenings</p>
            </div>
          )}
        </div>

        {isScreening && currentStep && <StepIndicator currentStep={currentStep} />}
      </div>
    </header>
  )
}
