'use client'

import { CatalogFile } from '@/lib/constants'
import { FileText, Download, Eye } from 'lucide-react'

interface PDFPreviewCardProps {
  file: CatalogFile
}

export function PDFPreviewCard({
  file,
}: PDFPreviewCardProps) {
  const hasFile = file.url

  const handleViewFile = () => {
    if (file.url) {
      window.open(file.url, '_blank')
    }
  }

  const handleDownloadFile = () => {
    if (file.url) {
      const a = document.createElement('a')
      a.href = file.url
      a.download = file.name || 'download.pdf'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-lg border-2 transition-all duration-300 ${
        hasFile
          ? 'border-foreground/20 bg-card'
          : 'border-dashed border-border/20 bg-foreground/2'
      }`}
    >
      <div className="h-96 flex flex-col items-center justify-center p-4">
        {!hasFile ? (
          // Empty State - should not happen with our filtering
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              <FileText className="h-12 w-12 text-foreground/10" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/50">No file</p>
              <p className="text-xs text-muted-foreground mt-1">File not uploaded</p>
            </div>
          </div>
        ) : (
          // File Present State with actual PDF viewer showing full page
          <div className="space-y-2 w-full h-full flex flex-col justify-between">
            <div className="flex-1 relative bg-white dark:bg-gray-800 rounded-md overflow-hidden border border-border/40 min-h-48">
              {file.url ? (
                <div className="relative w-full h-full">
                  {/* Actual PDF viewer showing full page */}
                  <iframe
                    src={`${file.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    className="w-full h-full"
                    style={{ border: 'none', height: '100%' }}
                    title={`${file.name} viewer`}
                    onError={(e) => {
                      // Fallback if iframe fails
                      const target = e.target as HTMLIFrameElement
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.innerHTML = `
                          <div class="flex items-center justify-center h-full p-4 text-center">
                            <div class="space-y-2">
                              <svg class="h-12 w-12 text-red-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                              </svg>
                              <p class="text-sm font-medium text-foreground/70">PDF Viewer</p>
                              <p class="text-xs text-muted-foreground">Click View to open full PDF</p>
                            </div>
                          </div>
                        `
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center space-y-1">
                    <FileText className="h-8 w-8 text-foreground/30 mx-auto" />
                    <p className="text-xs text-muted-foreground">PDF Preview</p>
                  </div>
                </div>
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground/70 truncate px-3 line-clamp-1">
                {file.name}
              </p>
            </div>
            <div className="flex gap-2 w-full">
              <button
                onClick={handleViewFile}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-md bg-foreground/10 px-3 py-2 text-sm font-medium text-foreground/70 transition-all hover:bg-foreground/20"
              >
                <Eye className="h-4 w-4" />
                <span className="hidden sm:inline">View</span>
              </button>
              <button
                onClick={handleDownloadFile}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-md bg-foreground/10 px-3 py-2 text-sm font-medium text-foreground/70 transition-all hover:bg-foreground/20"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
