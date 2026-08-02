'use client'

import { useState } from 'react'
import { CatalogFile } from '@/lib/constants'
import { Sheet, Download, Eye, AlertCircle } from 'lucide-react'
import { useEditor } from '@/lib/context/EditorContext'

interface ExcelPreviewCardProps {
  file: CatalogFile
  onFileUpload?: (file: File) => void
  uploadedUrl?: string
}

export function ExcelPreviewCard({
  file,
  onFileUpload,
  uploadedUrl,
}: ExcelPreviewCardProps) {
  const { isEditorMode } = useEditor()
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useState(null)[1]

  const hasFile = file.url || uploadedUrl

  const handleViewFile = () => {
    const fileUrl = uploadedUrl || file.url
    if (fileUrl) {
      window.open(fileUrl, '_blank')
    }
  }

  const handleDownloadFile = () => {
    const fileUrl = uploadedUrl || file.url
    if (fileUrl) {
      const a = document.createElement('a')
      a.href = fileUrl
      a.download = file.name || 'download.xlsx'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (!isEditorMode) return

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const excelFile = Array.from(files).find(
        (f) =>
          f.type ===
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
          f.type === 'application/vnd.ms-excel'
      )
      if (excelFile) {
        handleFileSelect(excelFile)
      }
    }
  }

  const handleFileSelect = async (file: File) => {
    setIsUploading(true)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + 30, 90))
    }, 200)

    setTimeout(() => {
      clearInterval(interval)
      setUploadProgress(100)
      if (onFileUpload) {
        onFileUpload(file)
      }
      setTimeout(() => {
        setIsUploading(false)
        setUploadProgress(0)
      }, 500)
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  // Grid preview with sample data
  const renderGridPreview = () => {
    const sampleData = [
      ['Product', 'Price', 'Stock'],
      ['Item A', '$10.99', '150'],
      ['Item B', '$24.50', '89'],
    ]
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 p-2 rounded-md w-full text-xs">
        <div className="grid grid-cols-3 gap-0.5">
          {sampleData.flat().map((cell, i) => (
            <div
              key={i}
              className="bg-foreground/5 border border-foreground/10 p-1 rounded text-center text-xs line-clamp-1 font-medium text-foreground/60"
            >
              {cell}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-lg border-2 transition-all duration-300 ${
        hasFile
          ? 'border-foreground/20 bg-card'
          : isEditorMode
            ? 'border-dashed border-border/40 hover:border-foreground/30 cursor-pointer hover:bg-foreground/2'
            : 'border-dashed border-border/20 bg-foreground/2'
      }`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="h-52 flex flex-col items-center justify-center p-3">
        {!hasFile ? (
          // Empty State
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              {isEditorMode ? (
                <Sheet className="h-12 w-12 text-foreground/20" />
              ) : (
                <AlertCircle className="h-12 w-12 text-foreground/10" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/50">
                {isEditorMode ? 'No Excel yet' : 'No file'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {isEditorMode
                  ? 'Drag & drop or click to upload'
                  : 'File not uploaded'}
              </p>
            </div>
          </div>
        ) : isUploading ? (
          // Uploading State
          <div className="space-y-3 w-full">
            <Sheet className="h-12 w-12 text-foreground/30 mx-auto" />
            <div className="space-y-1">
              <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full bg-foreground/40 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                {uploadProgress}%
              </p>
            </div>
          </div>
        ) : (
          // File Present State with Grid Preview
          <div className="space-y-2 w-full h-full flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-center w-full">
              {renderGridPreview()}
            </div>
            <div className="text-center space-y-0.5">
              <p className="text-xs font-medium text-foreground/70 truncate px-2 line-clamp-1">
                {file.name}
              </p>
            </div>
            <div className="flex gap-1.5 w-full">
              <button
                onClick={handleViewFile}
                className="flex-1 flex items-center justify-center gap-1 rounded-md bg-foreground/10 px-2 py-1 text-xs font-medium text-foreground/70 transition-all hover:bg-foreground/20"
              >
                <Eye className="h-3 w-3" />
                <span className="hidden sm:inline">View</span>
              </button>
              <button
                onClick={handleDownloadFile}
                className="flex-1 flex items-center justify-center gap-1 rounded-md bg-foreground/10 px-2 py-1 text-xs font-medium text-foreground/70 transition-all hover:bg-foreground/20"
              >
                <Download className="h-3 w-3" />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {isEditorMode && (
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleInputChange}
          accept=".xlsx,.xls"
        />
      )}
    </div>
  )
}
