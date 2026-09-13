'use client'

import { useState } from 'react'
import Image from 'next/image'
import { CatalogFile } from '@/lib/constants'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'

interface ImageGalleryCarouselProps {
  files: CatalogFile[]
}

export function ImageGalleryCarousel({
  files,
}: ImageGalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const galleryFiles = files.filter((f) => f.type === 'gallery')
  const filesWithUrls = galleryFiles.map((f) => ({
    ...f,
    hasFile: f.url,
    fileUrl: f.url,
  }))

  const filesWithContent = filesWithUrls.filter((f) => f.hasFile)
  const hasAnyFile = filesWithContent.length > 0

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filesWithContent.length - 1 : prev - 1
    )
  }

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === filesWithContent.length - 1 ? 0 : prev + 1
    )
  }

  const handleDownloadCurrent = () => {
    if (filesWithContent[currentIndex]) {
      const fileUrl = filesWithContent[currentIndex].fileUrl
      if (fileUrl) {
        const a = document.createElement('a')
        a.href = fileUrl
        a.download = filesWithContent[currentIndex].name || 'image'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      }
    }
  }

  if (galleryFiles.length === 0) return null

  // Return null if no content
  if (!hasAnyFile) return null

  return (
    <div className="space-y-4">
      {/* Carousel */}
      <div className="relative rounded-lg border-2 border-foreground/20 bg-card overflow-hidden transition-all duration-300">
        <div className="aspect-video bg-foreground/2 relative flex items-center justify-center">
          {/* Image Display */}
          <div className="relative w-full h-full group">
            <Image
              src={filesWithContent[currentIndex].fileUrl!}
              alt={filesWithContent[currentIndex].name}
              fill
              className="object-contain p-2"
            />

            {/* Navigation Buttons */}
            {filesWithContent.length > 1 && (
              <>
                <button
                  onClick={handlePrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-black/30 hover:bg-black/50 p-2"
                >
                  <ChevronLeft className="h-5 w-5 text-white" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-black/30 hover:bg-black/50 p-2"
                >
                  <ChevronRight className="h-5 w-5 text-white" />
                </button>
              </>
            )}

            {/* Image Counter */}
            {filesWithContent.length > 1 && (
              <div className="absolute bottom-2 right-2 bg-black/40 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                {currentIndex + 1} / {filesWithContent.length}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {hasAnyFile && filesWithContent.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filesWithContent.map((file, index) => (
            <button
              key={file.id}
              onClick={() => setCurrentIndex(index)}
              className={`relative flex-shrink-0 h-16 w-16 rounded-md overflow-hidden border-2 transition-all ${
                index === currentIndex
                  ? 'border-foreground/60'
                  : 'border-foreground/20 hover:border-foreground/40'
              }`}
            >
              <Image
                src={file.fileUrl!}
                alt={file.name}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Controls */}
      {hasAnyFile && (
        <div className="flex gap-2">
          <button
            onClick={handleDownloadCurrent}
            className="flex-1 flex items-center justify-center gap-2 rounded-md bg-foreground/10 px-3 py-2 text-sm font-medium text-foreground/70 transition-all hover:bg-foreground/20"
          >
            <Download className="h-4 w-4" />
            Download Current
          </button>
          {filesWithContent.length > 1 && (
            <p className="flex items-center text-xs text-muted-foreground">
              {filesWithContent.length} image{filesWithContent.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
