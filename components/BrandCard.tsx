'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Brand } from '@/lib/constants'

interface BrandCardProps {
  brand: Brand
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link href={`/brand/${brand.id}`}>
      <div className="group relative h-64 overflow-hidden rounded-xl border border-border/40 bg-card p-6 transition-all duration-300 hover:border-foreground/20 hover:shadow-lg hover:shadow-foreground/5 md:h-72 lg:h-80">
        {/* Background accent */}
        <div
          className="absolute inset-0 opacity-3 transition-opacity duration-300 group-hover:opacity-5"
          style={{ backgroundColor: brand.color }}
        />

        {/* Content */}
        <div className="relative flex h-full flex-col justify-between">
          {/* Header */}
          <div className="space-y-3">
            {/* Logo or fallback colored box */}
            <div className="relative h-16 w-16 overflow-hidden rounded-lg opacity-80 transition-opacity duration-300 group-hover:opacity-100">
              {brand.logo ? (
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  fill
                  className="object-contain p-1"
                  onError={(e) => {
                    // Fallback to colored box if image fails to load
                    const element = e.target as HTMLImageElement
                    element.style.display = 'none'
                  }}
                />
              ) : null}
              {/* Fallback colored box if no logo or image fails */}
              {!brand.logo && (
                <div
                  className="h-full w-full"
                  style={{ backgroundColor: brand.color }}
                />
              )}
            </div>
            <div>
              <h3 className="text-2xl font-light tracking-tight md:text-2xl lg:text-3xl">
                {brand.name}
              </h3>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <p className="text-sm font-light text-muted-foreground transition-colors duration-300 group-hover:text-foreground/70">
              {brand.description}
            </p>

            {/* CTA */}
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-all duration-300 group-hover:gap-3 group-hover:text-foreground/80">
              <span>Explore Catalog</span>
              <svg
                className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Subtle bottom border accent */}
        <div
          className="absolute bottom-0 left-0 h-px w-full transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(to right, ${brand.color}00, ${brand.color}40, ${brand.color}00)`,
            opacity: 0.3,
          }}
        />
      </div>
    </Link>
  )
}
