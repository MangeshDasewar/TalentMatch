'use client'

import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HistoryFiltersProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  filterScore: 'all' | 'high' | 'medium' | 'low'
  onFilterChange: (filter: 'all' | 'high' | 'medium' | 'low') => void
  totalCount: number
  filteredCount: number
}

export function HistoryFilters({
  searchTerm,
  onSearchChange,
  filterScore,
  onFilterChange,
  totalCount,
  filteredCount,
}: HistoryFiltersProps) {
  const filters: Array<{
    label: string
    value: 'all' | 'high' | 'medium' | 'low'
  }> = [
    { label: 'All Screenings', value: 'all' },
    { label: 'High Match (70%+)', value: 'high' },
    { label: 'Medium Match (50-69%)', value: 'medium' },
    { label: 'Low Match (<50%)', value: 'low' },
  ]

  return (
    <Card className="border-border">
      <div className="p-6 space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by candidate name or job title..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <label className="text-sm font-semibold text-foreground">Match Score</label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                variant={filterScore === filter.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFilterChange(filter.value)}
                className="w-full"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredCount}</span> of{' '}
            <span className="font-semibold text-foreground">{totalCount}</span> screenings
          </p>
        </div>
      </div>
    </Card>
  )
}
