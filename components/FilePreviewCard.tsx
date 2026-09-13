'use client'

import { CatalogFile } from '@/lib/constants'
import { FileText, Sheet, Images, Download, Eye } from 'lucide-react'

interface FilePreviewCardProps {
  file: CatalogFile
}

export function FilePreviewCard({ file }: FilePreviewCardProps) {
  const hasFile = file.url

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

  const handleViewFile = () => {
    if (file.url) {
      window.open(file.url, '_blank')
    }
  }

  const handleDownloadFile = () => {
    if (file.url) {
      const a = document.createElement('a')
      a.href = file.url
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
          : 'border-dashed border-border/20 bg-foreground/2'
      }`}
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

        {/* File uploaded - show buttons */}
        {hasFile && (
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
      </div>
    </div>
  )
}
