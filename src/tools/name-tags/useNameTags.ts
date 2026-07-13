import { useState, useCallback } from 'react'
import { nameTagConfig, type FontFamily, type FontSize, type Alignment } from './config'

export interface Attendee {
  id: string
  name: string
  role: string
}

export interface NameTagSettings {
  organization: string
  fontFamily: FontFamily
  fontSize: FontSize
  alignment: Alignment
}

export interface UseNameTagsReturn {
  attendees: Attendee[]
  settings: NameTagSettings
  draftName: string
  draftRole: string
  setDraftName: (v: string) => void
  setDraftRole: (v: string) => void
  updateSettings: (patch: Partial<NameTagSettings>) => void
  addAttendee: () => void
  removeAttendee: (id: string) => void
  clearAll: () => void
}

export function useNameTags(): UseNameTagsReturn {
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [draftName, setDraftName] = useState('')
  const [draftRole, setDraftRole] = useState('')
  const [settings, setSettings] = useState<NameTagSettings>({
    organization: nameTagConfig.defaults.organization,
    fontFamily: nameTagConfig.defaults.font,
    fontSize: nameTagConfig.defaults.fontSize,
    alignment: nameTagConfig.defaults.alignment,
  })

  const addAttendee = useCallback(() => {
    const trimmedName = draftName.trim()
    if (!trimmedName) return
    setAttendees((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: trimmedName, role: draftRole.trim() },
    ])
    setDraftName('')
    setDraftRole('')
  }, [draftName, draftRole])

  const removeAttendee = useCallback((id: string) => {
    setAttendees((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const clearAll = useCallback(() => setAttendees([]), [])

  const updateSettings = useCallback((patch: Partial<NameTagSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  return {
    attendees,
    settings,
    draftName,
    draftRole,
    setDraftName,
    setDraftRole,
    updateSettings,
    addAttendee,
    removeAttendee,
    clearAll,
  }
}
