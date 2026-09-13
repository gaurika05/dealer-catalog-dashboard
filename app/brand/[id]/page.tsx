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

  // Initialize files from constants on mount
  useEffect(() => {
    const defaultBrandFiles = defaultFiles[brandId] || []
    setFiles(defaultBrandFiles)
    
    // Scroll to top of page on load
    window.scrollTo(0, 0)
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

  return (
    <main className="min-h-screen bg-background">
      {/* Brand header */}
      <BrandHeader brand={brand} />

      {/* Content section */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <FilePreviewSection
          files={files}
        />
      </section>

      {/* Info section */}
      <section className="border-t border-border/40 bg-card/20 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Dealer Catalog. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
