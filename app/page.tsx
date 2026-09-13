'use client'

import { BrandGrid } from '@/components/BrandGrid'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero section */}
      <section className="border-b border-border/40 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="space-y-4 text-center">
            <h1 className="text-4xl font-light tracking-tight sm:text-5xl md:text-6xl">
              GAYATRI ENTERPRISES
            </h1>
            <p className="mx-auto max-w-2xl text-base font-light text-muted-foreground sm:text-lg">
              Access comprehensive catalogs, specifications, and product galleries from our premium brand partners
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-8 w-8 rounded-lg bg-foreground/10 flex items-center justify-center">
                  <span className="text-foreground/60">📄</span>
                </div>
                <span>PDF Catalogs</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-8 w-8 rounded-lg bg-foreground/10 flex items-center justify-center">
                  <span className="text-foreground/60">📊</span>
                </div>
                <span>Excel Specs</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-8 w-8 rounded-lg bg-foreground/10 flex items-center justify-center">
                  <span className="text-foreground/60">🖼️</span>
                </div>
                <span>Image Galleries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands grid section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <BrandGrid />
      </section>

      {/* Footer hint */}
      <section className="border-t border-border/40 bg-card/20 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            Click any brand card to view catalogs and resources
          </p>
        </div>
      </section>
    </main>
  )
}
