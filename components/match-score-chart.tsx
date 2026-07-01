'use client'

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

interface MatchScoreChartProps {
  score: number
}

export function MatchScoreChart({ score }: MatchScoreChartProps) {
  const data = [
    { name: 'Match', value: score },
    { name: 'Remaining', value: 100 - score },
  ]

  return (
    <div className="flex flex-col items-center justify-center h-full py-6">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              startAngle={90}
              endAngle={-270}
              innerRadius={60}
              outerRadius={90}
              dataKey="value"
              stroke="none"
            >
              <Cell fill={`var(--color-${score >= 70 ? 'success' : score >= 50 ? 'warning' : 'destructive'})`} />
              <Cell fill="var(--color-muted)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`text-5xl font-bold ${score >= 70 ? 'text-success' : score >= 50 ? 'text-warning' : 'text-destructive'}`}>
            {score}%
          </div>
          <div className="text-xs text-muted-foreground mt-1">Match Score</div>
        </div>
      </div>

      {/* Status */}
      <div className="mt-8 text-center space-y-2">
        <div className={`font-semibold ${score >= 70 ? 'text-success' : score >= 50 ? 'text-warning' : 'text-destructive'}`}>
          {score >= 75 ? 'Strong Match' : score >= 60 ? 'Good Match' : score >= 45 ? 'Moderate Match' : 'Weak Match'}
        </div>
        <p className="text-sm text-muted-foreground max-w-xs">
          {score >= 75
            ? 'This candidate has excellent qualifications'
            : score >= 60
              ? 'This candidate meets most requirements'
              : score >= 45
                ? 'This candidate has some relevant experience'
                : 'Consider other candidates'}
        </p>
      </div>
    </div>
  )
}
