'use client'

import { CatalogFile } from '@/lib/constants'
import { FilePreviewCard } from './FilePreviewCard'

interface FilePreviewSectionProps {
  files: CatalogFile[]
  onFileUpload?: (fileId: string, file: File) => void
  uploadedUrls?: Record<string, string>
}

export function FilePreviewSection({
  files,
  onFileUpload,
  uploadedUrls = {},
}: FilePreviewSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-light tracking-tight">Resources</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Download catalogs, specifications, and product images
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {files.map((file) => (
          <FilePreviewCard
            key={file.id}
            file={file}
            uploadedUrl={uploadedUrls[file.id]}
            onFileUpload={
              onFileUpload ? (f) => onFileUpload(file.id, f) : undefined
            }
          />
        ))}
      </div>
    </div>
  )
}
