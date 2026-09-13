'use client'

import Link from 'next/link'
import Image from 'next/image'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-75">
          <div className="relative h-8 w-8 rounded-lg overflow-hidden">
            <Image
              src="/GE_LOGO.jpg"
              alt="Gayatri Enterprises"
              fill
              className="object-contain"
            />
          </div>
          <span className="hidden font-light tracking-tight sm:inline">
            Catalog
          </span>
        </Link>
      </div>
    </header>
  )
}
