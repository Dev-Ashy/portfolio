'use client'

import { createContext, useContext, useState } from 'react'

type ViewMode = 'founder' | 'engineer' | 'designer'

const ViewModeContext = createContext<{
  mode: ViewMode
  setMode: (mode: ViewMode) => void
}>({
  mode: 'founder',
  setMode: () => {},
})

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ViewMode>('founder')
  return (
    <ViewModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ViewModeContext.Provider>
  )
}

export const useViewMode = () => useContext(ViewModeContext)
