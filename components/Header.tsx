'use client'

import Link from 'next/link'
import { useEditor } from '@/lib/context/EditorContext'
import { Edit2, X } from 'lucide-react'

export function Header() {
  const { isEditorMode, toggleEditorMode } = useEditor()

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-75">
          <div className="h-8 w-8 rounded-lg bg-foreground" />
          <span className="hidden font-light tracking-tight sm:inline">
            Dealer Catalog
          </span>
        </Link>

        {/* Editor Toggle */}
        <button
          onClick={toggleEditorMode}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 ${
            isEditorMode
              ? 'bg-foreground text-background hover:bg-foreground/90'
              : 'border border-border/40 text-foreground hover:border-foreground/30 hover:bg-foreground/5'
          }`}
        >
          {isEditorMode ? (
            <>
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">Exit Editor</span>
            </>
          ) : (
            <>
              <Edit2 className="h-4 w-4" />
              <span className="hidden sm:inline">Edit</span>
            </>
          )}
        </button>
      </div>
    </header>
  )
}
