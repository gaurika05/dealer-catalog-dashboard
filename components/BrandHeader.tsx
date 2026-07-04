'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Brand } from '@/lib/constants'
import { ChevronLeft } from 'lucide-react'

interface BrandHeaderProps {
  brand: Brand
}

export function BrandHeader({ brand }: BrandHeaderProps) {
  return (
    <div className="border-b border-border/40 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-light text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Catalog
        </Link>

        {/* Brand info */}
        <div className="flex items-start gap-6">
          {/* Brand logo or fallback colored box */}
          <div className="relative hidden h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl opacity-80 sm:block">
            {brand.logo ? (
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                fill
                className="object-contain p-2"
                onError={(e) => {
                  const element = e.target as HTMLImageElement
                  element.style.display = 'none'
                }}
              />
            ) : null}
            {/* Fallback colored box */}
            {!brand.logo && (
              <div
                className="h-full w-full"
                style={{ backgroundColor: brand.color }}
              />
            )}
          </div>

          {/* Brand details */}
          <div className="flex-1">
            <h1 className="text-4xl font-light tracking-tight md:text-5xl">
              {brand.name}
            </h1>
            <p className="mt-3 text-base font-light text-muted-foreground md:text-lg">
              {brand.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
