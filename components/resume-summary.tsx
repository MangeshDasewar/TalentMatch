'use client'

import { Card } from '@/components/ui/card'
import { FileText } from 'lucide-react'

interface ResumeSummaryProps {
  summary: string
}

export function ResumeSummary({ summary }: ResumeSummaryProps) {
  return (
    <Card className="border-border">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <h4 className="font-semibold text-foreground">Resume Summary</h4>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          {summary}
        </p>
      </div>
    </Card>
  )
}
