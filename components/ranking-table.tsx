'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowUpDown, CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RankingTableProps {
  matchedSkills: string[]
  missingSkills: string[]
  recommendedSkills: string[]
}

interface SkillItem {
  name: string
  status: 'matched' | 'missing' | 'recommended'
  importance: 'required' | 'optional'
  experience?: string
}

export function RankingTable({
  matchedSkills,
  missingSkills,
  recommendedSkills,
}: RankingTableProps) {
  const [sortBy, setSortBy] = useState<'status' | 'importance'>('status')

  const items: SkillItem[] = [
    ...matchedSkills.map(name => ({ name, status: 'matched' as const, importance: 'required' as const, experience: '3+ years' })),
    ...missingSkills.map(name => ({ name, status: 'missing' as const, importance: 'required' as const })),
    ...recommendedSkills.map(name => ({ name, status: 'recommended' as const, importance: 'optional' as const })),
  ]

  const sortedItems = [...items].sort((a, b) => {
    if (sortBy === 'status') {
      const statusOrder = { matched: 0, recommended: 1, missing: 2 }
      return statusOrder[a.status] - statusOrder[b.status]
    }
    return a.importance === 'required' ? -1 : 1
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'matched':
        return <CheckCircle2 className="w-4 h-4 text-success" />
      case 'missing':
        return <AlertCircle className="w-4 h-4 text-destructive" />
      case 'recommended':
        return <Lightbulb className="w-4 h-4 text-primary" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'matched':
        return <Badge className="bg-success/20 text-success">Matched</Badge>
      case 'missing':
        return <Badge className="bg-destructive/20 text-destructive">Missing</Badge>
      case 'recommended':
        return <Badge className="bg-primary/20 text-primary">Recommended</Badge>
      default:
        return null
    }
  }

  return (
    <Card className="border-border">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="font-semibold text-foreground">Skills Breakdown</h4>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('status')}
              className={cn(
                'flex items-center gap-1 px-3 py-1.5 rounded text-sm font-medium transition-colors',
                sortBy === 'status'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/70'
              )}
            >
              <ArrowUpDown className="w-3 h-3" />
              Status
            </button>
            <button
              onClick={() => setSortBy('importance')}
              className={cn(
                'flex items-center gap-1 px-3 py-1.5 rounded text-sm font-medium transition-colors',
                sortBy === 'importance'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/70'
              )}
            >
              <ArrowUpDown className="w-3 h-3" />
              Importance
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Skill</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Level</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Experience</th>
              </tr>
            </thead>
            <tbody>
              {sortedItems.map((item, index) => (
                <tr
                  key={`${item.name}-${index}`}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(item.status)}
                      <span className="font-medium text-foreground">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    {getStatusBadge(item.status)}
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="outline">
                      {item.importance === 'required' ? 'Required' : 'Optional'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {item.experience || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{matchedSkills.length}</div>
            <div className="text-xs text-muted-foreground">Matched</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-destructive">{missingSkills.length}</div>
            <div className="text-xs text-muted-foreground">Missing</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{recommendedSkills.length}</div>
            <div className="text-xs text-muted-foreground">Recommended</div>
          </div>
        </div>
      </div>
    </Card>
  )
}
