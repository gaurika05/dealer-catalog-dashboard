'use client'

import { CatalogFile } from '@/lib/constants'
import { PDFPreviewCard } from './PDFPreviewCard'
import { ExcelPreviewCard } from './ExcelPreviewCard'
import { ImageGalleryCarousel } from './ImageGalleryCarousel'

interface FilePreviewSectionProps {
  files: CatalogFile[]
  onFileUpload?: (fileId: string, file: File) => void
  uploadedUrls?: Record<string, string>
}

const FILE_TYPE_INFO: Record<string, { label: string; description: string }> =
  {
    pdf: {
      label: 'PDF Catalogs',
      description: 'Product catalogs, brochures, and documentation',
    },
    excel: {
      label: 'Excel Specifications',
      description: 'Technical specs, pricing, and detailed information',
    },
    gallery: {
      label: 'Image Galleries',
      description: 'Product photos, lifestyle images, and visual assets',
    },
  }

export function FilePreviewSection({
  files,
  onFileUpload,
  uploadedUrls = {},
}: FilePreviewSectionProps) {
  // Group files by type
  const groupedFiles = files.reduce(
    (acc, file) => {
      if (!acc[file.type]) {
        acc[file.type] = []
      }
      acc[file.type].push(file)
      return acc
    },
    {} as Record<string, CatalogFile[]>
  )

  // Only show types that have files with URLs (filter out empty files)
  const sortedTypes = (['pdf', 'excel', 'gallery'] as const).filter((type) => {
    const filesOfType = groupedFiles[type] || []
    return filesOfType.some((f) => f.url || uploadedUrls[f.id])
  })

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-lg font-light tracking-tight">Resources</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Download catalogs, specifications, and product images
        </p>
      </div>

      {sortedTypes.map((fileType) => {
        const typeFiles = groupedFiles[fileType]
        const typeInfo = FILE_TYPE_INFO[fileType]

        return (
          <div key={fileType} className="space-y-4">
            <div className="border-b border-border/40 pb-3">
              <h3 className="text-base font-light tracking-tight">
                {typeInfo.label}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {typeInfo.description}
              </p>
            </div>

            {fileType === 'pdf' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {typeFiles.map((file) => (
                  <PDFPreviewCard
                    key={file.id}
                    file={file}
                    uploadedUrl={uploadedUrls[file.id]}
                    onFileUpload={
                      onFileUpload ? (f) => onFileUpload(file.id, f) : undefined
                    }
                  />
                ))}
              </div>
            )}

            {fileType === 'excel' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {typeFiles.map((file) => (
                  <ExcelPreviewCard
                    key={file.id}
                    file={file}
                    uploadedUrl={uploadedUrls[file.id]}
                    onFileUpload={
                      onFileUpload ? (f) => onFileUpload(file.id, f) : undefined
                    }
                  />
                ))}
              </div>
            )}

            {fileType === 'gallery' && (
              <ImageGalleryCarousel
                files={typeFiles}
                uploadedUrls={uploadedUrls}
                onFileUpload={onFileUpload}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
