'use client'

import { useEffect, useMemo, useState } from 'react'
import { CatalogFile } from '@/lib/constants'
import { FileText, Download, Eye } from 'lucide-react'

interface PDFPreviewCardProps {
  file: CatalogFile
}

function canEmbedPdfInIframe() {
  if (typeof navigator === 'undefined') return false
  // Chrome/Safari on phones and tablets do not render PDFs inside iframes.
  // They inject a plugin UI (encoded filename + Open) instead of a page preview.
  return !/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
}

export function PDFPreviewCard({ file }: PDFPreviewCardProps) {
  const hasFile = Boolean(file.url)
  const [embedPdf, setEmbedPdf] = useState(false)

  const previewSrc = useMemo(() => {
    if (!file.url) return ''
    return `${encodeURI(file.url)}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`
  }, [file.url])

  useEffect(() => {
    setEmbedPdf(canEmbedPdfInIframe())
  }, [])

  const handleViewFile = () => {
    if (file.url) {
      window.open(encodeURI(file.url), '_blank')
    }
  }

  const handleDownloadFile = () => {
    if (file.url) {
      const a = document.createElement('a')
      a.href = encodeURI(file.url)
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
          <div className="space-y-2 w-full h-full flex flex-col justify-between">
            <div className="flex-1 relative bg-white dark:bg-gray-800 rounded-md overflow-hidden border border-border/40 min-h-48">
              {embedPdf ? (
                <iframe
                  src={previewSrc}
                  className="w-full h-full"
                  style={{ border: 'none', height: '100%' }}
                  title={`${file.name} viewer`}
                />
              ) : (
                <button
                  type="button"
                  onClick={handleViewFile}
                  className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center transition-colors hover:bg-foreground/5"
                >
                  <span className="rounded-md bg-foreground/10 px-2 py-0.5 text-[11px] font-medium tracking-wide text-foreground/50">
                    PDF
                  </span>
                  <FileText className="h-12 w-12 text-foreground/20" />
                  <span className="text-sm font-medium text-foreground/70">
                    Open catalog
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Preview opens in a new tab on this device
                  </span>
                </button>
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
                <span>View</span>
              </button>
              <button
                onClick={handleDownloadFile}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-md bg-foreground/10 px-3 py-2 text-sm font-medium text-foreground/70 transition-all hover:bg-foreground/20"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
