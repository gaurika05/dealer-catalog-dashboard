'use client'

import { CatalogFile } from '@/lib/constants'
import { Sheet, Download, Eye, AlertCircle } from 'lucide-react'
interface ExcelPreviewCardProps {
  file: CatalogFile
}

export function ExcelPreviewCard({
  file,
}: ExcelPreviewCardProps) {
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
      a.download = file.name || 'download.xlsx'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }

  // Professional Excel file representation
  const renderGridPreview = () => {
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border border-green-200 dark:border-green-800 rounded-md w-full overflow-hidden shadow-sm">
        <div className="bg-green-100 dark:bg-green-900/30 px-4 py-3 border-b border-green-200 dark:border-green-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Sheet className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-foreground/80 text-sm truncate max-w-[200px]">{file.name}</p>
              <p className="text-xs text-muted-foreground">Excel Spreadsheet</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-green-700 dark:text-green-400">.XLSX</p>
          </div>
        </div>
        <div className="p-6 text-center">
          <div className="grid grid-cols-8 gap-1 mb-4 opacity-30">
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} className="h-2 bg-green-400 rounded-sm" />
            ))}
          </div>
          <div className="grid grid-cols-8 gap-1 opacity-20">
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} className="h-2 bg-green-400 rounded-sm" />
            ))}
          </div>
          <p className="mt-4 text-sm font-medium text-foreground/60">
            Click View to open spreadsheet
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Contains product specifications and data
          </p>
        </div>
      </div>
    )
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
          // Empty State
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              <AlertCircle className="h-12 w-12 text-foreground/10" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/50">No file</p>
              <p className="text-xs text-muted-foreground mt-1">File not uploaded</p>
            </div>
          </div>
        ) : (
          // File Present State with Grid Preview
          <div className="space-y-2 w-full h-full flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-center w-full">
              {renderGridPreview()}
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
