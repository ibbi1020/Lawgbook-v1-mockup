import { useState } from 'react'
import data from '@/../product/sections/dashboard/data.json'
import type { TimeEntry } from '@/../product/sections/dashboard/types'
import { Dashboard } from './components/Dashboard'

export default function DashboardPreview() {
  // Simple local state for the preview to allow interactivity
  const [entries, setEntries] = useState<TimeEntry[]>(data.timeEntries as TimeEntry[])

  const handleUpdate = (id: string, updates: Partial<TimeEntry>) => {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e))
  }

  const handlePush = (ids: string[]) => {
    setEntries(prev => prev.map(e => ids.includes(e.id) ? { ...e, status: 'pushed', pushedAt: new Date().toISOString() } : e))
    console.log('Pushing entries:', ids)
  }

  const handleResolveConflict = (id: string, resolution: 'one_bill' | 'multiple_bills') => {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, hasConflict: false } : e))
    console.log('Resolved conflict:', id, resolution)
  }

  return (
    <Dashboard
      timeEntries={entries}
      activities={data.activities as any[]}
      matters={data.matters}
      integrations={data.integrations}
      onPushEntries={handlePush}
      onUpdateEntry={handleUpdate}
      onResolveConflict={handleResolveConflict}
      onDeleteEntry={(id) => console.log('Delete:', id)}
      onCreateEntry={(entry) => console.log('Create:', entry)}
    />
  )
}
