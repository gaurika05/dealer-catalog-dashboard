'use client'

import { useState, useRef } from 'react'
import { CatalogFile } from '@/lib/constants'
import { FileText, Sheet, Images, Download, Eye } from 'lucide-react'
import { useEditor } from '@/lib/context/EditorContext'

interface FilePreviewCardProps {
  file: CatalogFile
  onFileUpload?: (file: File) => void
  uploadedUrl?: string
}

export function FilePreviewCard({ file, onFileUpload, uploadedUrl }: FilePreviewCardProps) {
  const { isEditorMode } = useEditor()
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const getIcon = () => {
    switch (file.type) {
      case 'pdf':
        return <FileText className="h-12 w-12" />
      case 'excel':
        return <Sheet className="h-12 w-12" />
      case 'gallery':
        return <Images className="h-12 w-12" />
      default:
        return <FileText className="h-12 w-12" />
    }
  }

  const getFileTypeLabel = () => {
    switch (file.type) {
      case 'pdf':
        return 'PDF Document'
      case 'excel':
        return 'Excel Sheet'
      case 'gallery':
        return 'Image Gallery'
      default:
        return 'File'
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    if (!isEditorMode) return
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    if (!isEditorMode) return
    e.preventDefault()
    setIsDragging(false)

    const droppedFiles = e.dataTransfer.files
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles[0])
    }
  }

  const handleFileSelect = async (selectedFile: File) => {
    setIsUploading(true)
    setUploadProgress(0)

    try {
      // Simulate file upload with progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((resolve) => setTimeout(resolve, 50))
        setUploadProgress(i)
      }

      if (onFileUpload) {
        onFileUpload(selectedFile)
      }
    } catch (error) {
      console.error('Upload error:', error)
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (selectedFiles && selectedFiles.length > 0) {
      handleFileSelect(selectedFiles[0])
    }
  }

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
      a.download = file.name || 'download'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }

  return (
    <div
      className={`group relative h-48 overflow-hidden rounded-lg border-2 transition-all duration-300 ${
        hasFile
          ? 'border-foreground/20 bg-card'
          : isDragging
            ? 'border-foreground/50 border-solid bg-foreground/5'
            : 'border-dashed border-border/40 hover:border-foreground/30'
      } ${isEditorMode && !hasFile ? 'cursor-pointer hover:bg-foreground/2' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => isEditorMode && !hasFile && fileInputRef.current?.click()}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-card" />

      {/* Content */}
      <div className="relative flex h-full flex-col items-center justify-center gap-3 p-4">
        {/* Icon */}
        <div className={`transition-colors duration-300 ${
          hasFile 
            ? 'text-foreground/60' 
            : 'text-foreground/40 group-hover:text-foreground/60'
        }`}>
          {getIcon()}
        </div>

        {/* Text */}
        <div className="text-center">
          <p className="text-sm font-medium text-foreground/70">{file.name}</p>
          <p className="text-xs text-muted-foreground">{getFileTypeLabel()}</p>
        </div>

        {/* Upload Progress */}
        {isUploading && (
          <div className="w-full max-w-20">
            <div className="h-1 overflow-hidden rounded-full bg-foreground/10">
              <div
                className="h-full bg-foreground/40 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="mt-1 text-center text-xs text-foreground/50">
              {uploadProgress}%
            </p>
          </div>
        )}

        {/* File uploaded - show buttons */}
        {hasFile && !isUploading && (
          <div className="flex gap-2">
            <button
              onClick={handleViewFile}
              className="flex items-center gap-1 rounded-md bg-foreground/10 px-3 py-1 text-xs font-medium text-foreground/70 transition-all hover:bg-foreground/20"
            >
              <Eye className="h-3 w-3" />
              View
            </button>
            <button
              onClick={handleDownloadFile}
              className="flex items-center gap-1 rounded-md bg-foreground/10 px-3 py-1 text-xs font-medium text-foreground/70 transition-all hover:bg-foreground/20"
            >
              <Download className="h-3 w-3" />
              Download
            </button>
          </div>
        )}

        {/* Upload hint (editor mode, no file) */}
        {isEditorMode && !hasFile && !isUploading && (
          <p className="text-xs text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Drag & drop or click to upload
          </p>
        )}
      </div>

      {/* Hidden file input */}
      {isEditorMode && (
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleInputChange}
          accept={
            file.type === 'pdf'
              ? '.pdf'
              : file.type === 'excel'
                ? '.xlsx,.xls'
                : '.jpg,.jpeg,.png,.gif,.webp'
          }
        />
      )}
    </div>
  )
}
