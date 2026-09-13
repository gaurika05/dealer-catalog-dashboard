'use client'

import { CatalogFile } from '@/lib/constants'
import { PDFPreviewCard } from './PDFPreviewCard'
import { ExcelPreviewCard } from './ExcelPreviewCard'
import { ImageGalleryCarousel } from './ImageGalleryCarousel'

interface FilePreviewSectionProps {
  files: CatalogFile[]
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

  // Only show types that have files with URLs
  const sortedTypes = (['pdf', 'excel', 'gallery'] as const).filter((type) => {
    const filesOfType = groupedFiles[type] || []
    return filesOfType.some((f) => f.url)
  })

  return (
    <div className="space-y-20">
      <div>
        <h2 className="text-2xl font-light tracking-tight">Resources</h2>
        <p className="mt-2 text-base text-muted-foreground">
          Download catalogs, specifications, and product images
        </p>
      </div>

      {sortedTypes.map((fileType) => {
        const typeFiles = groupedFiles[fileType]
        const typeInfo = FILE_TYPE_INFO[fileType]

        return (
          <div key={fileType} className="space-y-6">
            <div className="border-b border-border/40 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-light tracking-tight">
                  {typeInfo.label}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {typeInfo.description}
                </p>
              </div>
              <div className="text-sm font-medium text-muted-foreground bg-foreground/5 px-3 py-1.5 rounded-full">
                {typeFiles.filter((f) => f.url).length} {typeFiles.filter((f) => f.url).length === 1 ? 'file' : 'files'}
              </div>
            </div>

            {fileType === 'pdf' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {typeFiles.map((file) => (
                  <PDFPreviewCard
                    key={file.id}
                    file={file}
                  />
                ))}
              </div>
            )}

            {fileType === 'excel' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {typeFiles.map((file) => (
                  <ExcelPreviewCard
                    key={file.id}
                    file={file}
                  />
                ))}
              </div>
            )}

            {fileType === 'gallery' && (
              <ImageGalleryCarousel
                files={typeFiles}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
