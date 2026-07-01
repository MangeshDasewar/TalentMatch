'use client'

import { useState, useRef, useEffect } from 'react'
import { Upload, File, AlertCircle } from 'lucide-react'
import { toast } from "sonner"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface ResumeUploadProps {
  onNext: () => void
}

interface Job {

  _id?: string

  id?: string

  title: string

   qualification?: string

  location?: string

  experience?: string

  description?: string
}

export function ResumeUpload({
  onNext,
}: ResumeUploadProps) {

  const [file, setFile] =
    useState<File | null>(null)

  const [isDragging, setIsDragging] =
    useState(false)

  const [isLoading, setIsLoading] =
    useState(false)

const [jobs, setJobs] =
  useState<Job[]>([])

const [selectedJobId, setSelectedJobId] =
  useState("")


  const fileInputRef =
    useRef<HTMLInputElement>(null)

useEffect(() => {

  const fetchJobs = async () => {

    try {

      const response =
        await fetch(
          "http://127.0.0.1:8000/jobs",
          {
            cache: "no-store",
          }
        )

      const data =
        await response.json()

      setJobs(data)

    } catch (error) {

      console.error(
        "Failed to fetch jobs",
        error
      )
    }
  }

  fetchJobs()

}, [])



  const handleDragOver = (
    e: React.DragEvent
  ) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (
    e: React.DragEvent
  ) => {

    e.preventDefault()

    setIsDragging(false)

    const files = e.dataTransfer.files

    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    if (
      e.target.files &&
      e.target.files.length > 0
    ) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (
    selectedFile: File
  ) => {

    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]

    if (!validTypes.includes(selectedFile.type)) {
     toast.error(
  "Please upload PDF or Word file"
)
      return
    }

    if (
      selectedFile.size >
      5 * 1024 * 1024
    ) {
     toast.error(
  "File must be less than 5MB"
)
      return
    }

    setFile(selectedFile)

    const reader = new FileReader()

    reader.onload = () => {

      sessionStorage.setItem(
        'resumeFile',
        JSON.stringify({
          name: selectedFile.name,
          type: selectedFile.type,
          content: reader.result,
        })
      )

    }

    reader.readAsDataURL(selectedFile)
  }

  const handleContinue = async () => {

   if (!file || !selectedJobId) {

 toast.error(
  "Please select a job role"
)
  return
}

sessionStorage.setItem(
  "selectedJob",
  selectedJobId
)

    setIsLoading(true)

    await new Promise(resolve =>
      setTimeout(resolve, 1200)
    )

    setIsLoading(false)

    onNext()
  }

  return (
    <div className="space-y-8">

      <div className="space-y-2">

        <h3 className="text-xl font-semibold text-foreground">
          Upload Candidates Resume
        </h3>

        <p className="text-muted-foreground">
          Upload a PDF or Word document.
        </p>

      </div>

<Card>

  <div className="p-6 space-y-4">

    <div>

      <h4 className="text-lg font-semibold">
        Select Job Role
      </h4>

      <p className="text-sm text-muted-foreground mt-1">
        Choose the job role for ATS analysis
      </p>

    </div>

    <select
      value={selectedJobId}
      onChange={(e) =>
        setSelectedJobId(e.target.value)
      }
      className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
    >

      <option value="">
        Select Job Role
      </option>

      {jobs.map((job) => (
<option
  key={job._id}
  value={JSON.stringify(job)}
>

          {job.title}

        </option>

      ))}

    </select>

  </div>

</Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <Card
          className={cn(
            'border-2 border-dashed transition-all cursor-pointer',

            isDragging
              ? 'border-primary bg-primary/5'
              : file
                ? 'border-green-500 bg-green-50'
                : 'border-border hover:border-primary'
          )}

          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}

          onClick={() => {

  if (!file) {
    fileInputRef.current?.click()
  }

}}
>

          <div className="p-12 text-center">

            <div className="mb-4 flex justify-center">

              {file ? (
                <div className="w-16 h-16 rounded-lg bg-green-100 flex items-center justify-center">
                  <File className="w-8 h-8 text-green-600" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
              )}

            </div>

           {file ? (

  <div className="space-y-3">

    <div>

      <p className="font-semibold">
        {file.name}
      </p>

      <p className="text-sm text-muted-foreground">
        {(file.size / 1024).toFixed(2)} KB
      </p>

    </div>

    {/* Resume Preview Modal */}
    <Dialog>

     <DialogTrigger asChild>

  <Button
    type="button"
    variant="outline"
    size="sm"
    onClick={(e) => e.stopPropagation()}
  >
    Preview Resume
  </Button>

</DialogTrigger>

      <DialogContent className="max-w-7xl w-[95vw] h-[95vh] p-4">

        <DialogHeader>

          <DialogTitle>
            Resume Preview
          </DialogTitle>

        </DialogHeader>

        <div className="w-full h-[75vh]">

  <iframe
    src={URL.createObjectURL(file)}
    className="w-full h-full rounded-md"
  />

</div>

      </DialogContent>

    </Dialog>

  </div>

) : (
              <div>

                <p className="font-semibold">
                  Drag and drop your resume
                </p>

                <p className="text-sm text-muted-foreground">
                  or click to browse
                </p>

              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileInput}
              accept=".pdf,.doc,.docx"
              className="hidden"
            />

          </div>

        </Card>

        <div className="space-y-6">

          <Card className="bg-muted/30">

            <div className="p-6 space-y-4">

              <h4 className="font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Accepted Formats
              </h4>

              <ul className="space-y-2 text-sm text-muted-foreground">

                <li>• PDF (.pdf)</li>

                <li>• DOC / DOCX</li>

              </ul>

            </div>

          </Card>

        </div>

      </div>

      <div className="flex justify-end">

        <Button
          onClick={handleContinue}
          disabled={!file || isLoading}
          size="lg"
        >

          {isLoading
            ? 'Processing...'
            : 'Continue'}

        </Button>

      </div>

    </div>
  )
}