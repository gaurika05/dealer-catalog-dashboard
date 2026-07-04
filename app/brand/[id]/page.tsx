'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { brands, defaultFiles, CatalogFile } from '@/lib/constants'
import { BrandHeader } from '@/components/BrandHeader'
import { FilePreviewSection } from '@/components/FilePreviewSection'

export default function BrandPage() {
  const params = useParams()
  const brandId = params.id as string
  const [files, setFiles] = useState<CatalogFile[]>([])
  const [uploadedUrls, setUploadedUrls] = useState<Record<string, string>>({})

  // Initialize files from localStorage on mount
  useEffect(() => {
    const defaultBrandFiles = defaultFiles[brandId] || []
    setFiles(defaultBrandFiles)

    // Load persisted file URLs from localStorage
    const storedUrls = localStorage.getItem(`catalog-files-${brandId}`)
    if (storedUrls) {
      try {
        setUploadedUrls(JSON.parse(storedUrls))
      } catch (e) {
        console.error('Failed to parse stored URLs:', e)
      }
    }
  }, [brandId])

  const brand = brands.find((b) => b.id === brandId)

  if (!brand) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-2xl font-light">Brand not found</h1>
            <p className="mt-2 text-muted-foreground">
              The brand you&apos;re looking for doesn&apos;t exist.
            </p>
          </div>
        </div>
      </main>
    )
  }

  const handleFileUpload = (fileId: string, file: File) => {
    const objectUrl = URL.createObjectURL(file)
    
    // Update state
    setUploadedUrls((prev) => {
      const updated = {
        ...prev,
        [fileId]: objectUrl,
      }
      // Persist to localStorage
      localStorage.setItem(`catalog-files-${brandId}`, JSON.stringify(updated))
      return updated
    })

    setFiles((prevFiles) =>
      prevFiles.map((f) =>
        f.id === fileId
          ? {
              ...f,
              url: objectUrl,
              name: file.name || f.name,
            }
          : f
      )
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Brand header */}
      <BrandHeader brand={brand} />

      {/* Content section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <FilePreviewSection 
          files={files} 
          onFileUpload={handleFileUpload}
          uploadedUrls={uploadedUrls}
        />
      </section>

      {/* Info section */}
      <section className="border-t border-border/40 bg-card/20 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Resources info */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Resources
              </h3>
              <p className="text-sm font-light text-foreground/70">
                All necessary files for dealer information and product details
              </p>
            </div>

            {/* Format info */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Formats Supported
              </h3>
              <p className="text-sm font-light text-foreground/70">
                PDF, Excel spreadsheets, and image galleries
              </p>
            </div>

            {/* Editor info */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Edit Resources
              </h3>
              <p className="text-sm font-light text-foreground/70">
                Use the Edit button in the header to upload new files
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
