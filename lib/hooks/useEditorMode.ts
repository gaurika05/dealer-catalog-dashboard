'use client'

import { useState, useCallback } from 'react'

export function useEditorMode() {
  const [isEditorMode, setIsEditorMode] = useState(false)

  const toggleEditorMode = useCallback(() => {
    setIsEditorMode((prev) => !prev)
  }, [])

  return { isEditorMode, toggleEditorMode }
}
