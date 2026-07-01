'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react'

interface SkillsAnalysisProps {
  matched: string[]
  missing: string[]
  recommended: string[]
}

export function SkillsAnalysis({
  matched,
  missing,
  recommended,
}: SkillsAnalysisProps) {
  return (
    <div className="space-y-4">
      {/* Matched Skills */}
      <Card className="border-success/20 bg-success/5">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-success" />
            <h4 className="font-semibold text-foreground">
              Matched Skills ({matched.length})
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {matched.map((skill) => (
              <Badge
                key={skill}
                className="bg-success/20 text-success hover:bg-success/30"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </Card>

      {/* Missing Skills */}
      <Card className="border-destructive/20 bg-destructive/5">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-destructive" />
            <h4 className="font-semibold text-foreground">
              Missing Skills ({missing.length})
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {missing.length > 0 ? (
              missing.map((skill) => (
                <Badge
                  key={skill}
                  className="bg-destructive/20 text-destructive hover:bg-destructive/30"
                >
                  {skill}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No missing skills</p>
            )}
          </div>
        </div>
      </Card>

      {/* Recommended Skills */}
      <Card className="border-primary/20 bg-primary/5">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-primary" />
            <h4 className="font-semibold text-foreground">
              Recommended Skills ({recommended.length})
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {recommended.map((skill) => (
              <Badge
                key={skill}
                className="bg-primary/20 text-primary hover:bg-primary/30"
              >
                {skill}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            These skills are not required but would enhance candidate&apos;s profile
          </p>
        </div>
      </Card>
    </div>
  )
}
