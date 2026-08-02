'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { CatalogFile } from '@/lib/constants'
import { Images, ChevronLeft, ChevronRight, Download, AlertCircle } from 'lucide-react'
import { useEditor } from '@/lib/context/EditorContext'

interface ImageGalleryCarouselProps {
  files: CatalogFile[]
  onFileUpload?: (fileId: string, file: File) => void
  uploadedUrls?: Record<string, string>
}

export function ImageGalleryCarousel({
  files,
  onFileUpload,
  uploadedUrls = {},
}: ImageGalleryCarouselProps) {
  const { isEditorMode } = useEditor()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const galleryFiles = files.filter((f) => f.type === 'gallery')
  const filesWithUrls = galleryFiles.map((f) => ({
    ...f,
    hasFile: f.url || uploadedUrls[f.id],
    fileUrl: uploadedUrls[f.id] || f.url,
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

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (!isEditorMode) return

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const imageFile = Array.from(files).find((f) =>
        ['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(
          f.type
        )
      )
      if (imageFile && galleryFiles.length > 0) {
        handleFileSelect(imageFile, galleryFiles[0].id)
      }
    }
  }

  const handleFileSelect = async (file: File, fileId: string) => {
    setIsUploading(true)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + 30, 90))
    }, 200)

    setTimeout(() => {
      clearInterval(interval)
      setUploadProgress(100)
      if (onFileUpload) {
        onFileUpload(fileId, file)
      }
      setTimeout(() => {
        setIsUploading(false)
        setUploadProgress(0)
      }, 500)
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0 && galleryFiles.length > 0) {
      handleFileSelect(files[0], galleryFiles[0].id)
    }
  }

  if (galleryFiles.length === 0) return null

  return (
    <div className="space-y-4">
      {/* Carousel */}
      <div
        className={`relative rounded-lg border-2 overflow-hidden transition-all duration-300 ${
          hasAnyFile
            ? 'border-foreground/20 bg-card'
            : isEditorMode
              ? 'border-dashed border-border/40 hover:border-foreground/30 cursor-pointer hover:bg-foreground/2'
              : 'border-dashed border-border/20 bg-foreground/2'
        }`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="aspect-video bg-foreground/2 relative flex items-center justify-center">
          {!hasAnyFile ? (
            // Empty State
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                {isEditorMode ? (
                  <Images className="h-16 w-16 text-foreground/20" />
                ) : (
                  <AlertCircle className="h-16 w-16 text-foreground/10" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/50">
                  {isEditorMode ? 'No images yet' : 'No gallery'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {isEditorMode
                    ? 'Drag & drop or click to upload images'
                    : 'Gallery not set up'}
                </p>
              </div>
            </div>
          ) : isUploading ? (
            // Uploading State
            <div className="space-y-3 text-center">
              <Images className="h-12 w-12 text-foreground/30 mx-auto" />
              <div className="space-y-1">
                <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10 w-32 mx-auto">
                  <div
                    className="h-full bg-foreground/40 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">{uploadProgress}%</p>
              </div>
            </div>
          ) : (
            // Image Display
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
          )}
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

      {isEditorMode && (
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleInputChange}
          accept=".jpg,.jpeg,.png,.gif,.webp"
        />
      )}
    </div>
  )
}
