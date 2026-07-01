'use client'

import { Card } from '@/components/ui/card'

import { Button } from '@/components/ui/button'

import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import {
  Eye,
  Trash2,
  Calendar,
  FileText
} from 'lucide-react'

interface HistoryItem {

  _id?: string

  id: string | number

  date: string

  candidateName: string

  jobTitle: string

  matchScore: number

  status?: string

  matchedSkills?: string[]

  missingSkills?: string[]

  recommendedSkills?: string[]

  summary?: string
}

interface HistoryTableProps {

  items: HistoryItem[]

  onViewDetails:
    (item: HistoryItem) => void

  onDelete:
    (id: string) => void

  onScheduleInterview:
  (item: any) => void
}

export function HistoryTable({

  items,

  onViewDetails,

  onDelete,

  onScheduleInterview,

}: HistoryTableProps) {

  const getScoreBadge =
    (score: number) => {

      if (score >= 70) {

        return (

          <Badge className="bg-success/20 text-success">

            High Match

          </Badge>
        )
      }

      if (score >= 50) {

        return (

          <Badge className="bg-warning/20 text-warning">

            Medium Match

          </Badge>
        )
      }



      return (

        <Badge className="bg-destructive/20 text-destructive">

          Low Match

        </Badge>
      )
    }

  const formatDate =
    (isoDate: string) => {

      return new Date(
        isoDate
      ).toLocaleDateString(
        'en-US',
        {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }
      )
    }

    

  return (

    <Card className="border-border">

      <div className="overflow-x-auto">

        <table className="w-full text-sm">

          <thead>

            <tr className="border-b border-border">

              <th className="text-left py-4 px-6 font-semibold text-foreground">

                Candidate Name

              </th>

              <th className="text-left py-4 px-6 font-semibold text-foreground">

                Job Title

              </th>

              <th className="text-left py-4 px-6 font-semibold text-foreground">

                Match Score

              </th>

              <th className="text-left py-4 px-6 font-semibold text-foreground">

                Date

              </th>
              <th className="text-left py-4 px-6 font-semibold text-foreground">

  Status

</th>

              <th className="text-right py-4 px-6 font-semibold text-foreground">

                Actions

              </th>

            </tr>

          </thead>

          <tbody>

            {items.map((item) => (

              <tr
                key={
                  item._id ||
                  item.id
                }
                className="border-b border-border/50 hover:bg-muted/20 transition-colors"
              >

                {/* Candidate */}

                <td className="py-4 px-6">

                  <div className="font-medium text-foreground">

                    {item.candidateName}

                  </div>

                </td>

                {/* Job */}

                <td className="py-4 px-6">

                  <div className="text-muted-foreground">

                    {item.jobTitle}

                  </div>

                </td>

                {/* Score */}

                <td className="py-4 px-6">

                  <div className="flex items-center gap-2">

                    <div className="text-lg font-bold text-foreground">

                      {item.matchScore}%

                    </div>

                    {getScoreBadge(
                      item.matchScore
                    )}

                  </div>

                </td>

                {/* Date */}

                <td className="py-4 px-6">

                  <div className="text-muted-foreground text-sm">

                    {formatDate(
                      item.date
                    )}

                  </div>

                </td>

                {/* Status */}

<td className="py-4 px-6">

  <span
    className={`px-3 py-1 rounded-full text-sm font-medium
      ${
        item.status === 'Selected'
          ? 'bg-green-100 text-green-700'
          : item.status === 'Rejected'
          ? 'bg-red-100 text-red-700'
          : item.status === 'Interview Scheduled'
          ? 'bg-blue-100 text-blue-700'
          : item.status === 'Completed'
          ? 'bg-emerald-100 text-emerald-700'
          : item.status === 'Cancelled'
          ? 'bg-muted text-gray-700'
          : 'bg-yellow-100 text-yellow-700'
      }
    `}
  >

    {item.status || 'Shortlisted'}

  </span>

</td>


                {/* Actions */}

                <td className="py-4 px-6">

                  <div className="flex items-center justify-end gap-2">

                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        onViewDetails(
                          item
                        )
                      }
                      className="gap-1"
                    >

                      <Eye className="w-4 h-4" />

                      View

                    </Button>
                   <Button
  size="sm"
  variant="ghost"
  onClick={() =>
    window.open(
      `http://127.0.0.1:8000/report/${item.id}`,
      "_blank"
    )
  }
  className="gap-1 text-green-600"
>
  <FileText className="w-4 h-4" />
  Report
</Button>




{item.status !==
  'Interview Scheduled' &&

 item.status !==
  'Completed' &&

 item.status !==
  'Selected' &&

 item.status !==
  'Rejected' &&

 item.status !==
  'Cancelled' && (

  <Button
    size="sm"
    variant="ghost"
    onClick={() =>
      onScheduleInterview(
        item
      )
    }
    className="gap-1 text-blue-600"
  >

    <Calendar className="w-4 h-4" />

    Interview

  </Button>
)}


<AlertDialog>

  <AlertDialogTrigger asChild>

    <Button
      size="sm"
      variant="ghost"
      className="gap-1 text-destructive hover:text-destructive hover:bg-destructive/10"
    >
      <Trash2 className="w-4 h-4" />
    </Button>

  </AlertDialogTrigger>

  <AlertDialogContent>

    <AlertDialogHeader>

      <AlertDialogTitle>
        Delete Candidate
      </AlertDialogTitle>

      <AlertDialogDescription>
        Are you sure you want to delete this candidate?
      </AlertDialogDescription>

    </AlertDialogHeader>

    <AlertDialogFooter>

      <AlertDialogCancel>
        Cancel
      </AlertDialogCancel>

      <AlertDialogAction
        onClick={() =>
          onDelete(
            String(item.id)
          )
        }
      >
        Delete
      </AlertDialogAction>

    </AlertDialogFooter>

  </AlertDialogContent>

</AlertDialog>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Card>
  )
}