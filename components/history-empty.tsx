'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { History, Plus } from 'lucide-react'

export function HistoryEmpty() {
  return (
    <Card className="border-border border-dashed">
      <div className="p-12 text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
            <History className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">
            No Screenings Yet
          </h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Start by uploading a resume and entering a job description to get your first AI-powered screening analysis.
          </p>
        </div>

        <Link href="/screening/1">
          <Button size="lg" className="gap-2">
            <Plus className="w-4 h-4" />
            Start New Screening
          </Button>
        </Link>
      </div>
    </Card>
  )
}
