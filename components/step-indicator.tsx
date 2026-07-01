'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StepIndicatorProps {
  currentStep: number
}

const steps = [
  { number: 1, title: 'Upload Resume' },
  { number: 2, title: 'Job Description' },
  { number: 3, title: 'Results' },
]

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all',
              currentStep > step.number
                ? 'bg-success text-success-foreground'
                : currentStep === step.number
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
            )}
          >
            {currentStep > step.number ? (
              <Check className="w-5 h-5" />
            ) : (
              step.number
            )}
          </div>

          {index < steps.length - 1 && (
            <div
              className={cn(
                'w-8 h-1 mx-1 rounded-full transition-colors',
                currentStep > step.number ? 'bg-success' : 'bg-muted'
              )}
            />
          )}
        </div>
      ))}
    </div>
  )
}
