'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface EditorContextType {
  isEditorMode: boolean
  toggleEditorMode: () => void
}

const EditorContext = createContext<EditorContextType | undefined>(undefined)

export function EditorProvider({ children }: { children: ReactNode }) {
  const [isEditorMode, setIsEditorMode] = useState(false)

  const toggleEditorMode = () => {
    setIsEditorMode((prev) => !prev)
  }

  return (
    <EditorContext.Provider value={{ isEditorMode, toggleEditorMode }}>
      {children}
    </EditorContext.Provider>
  )
}

export function useEditor() {
  const context = useContext(EditorContext)
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider')
  }
  return context
}
