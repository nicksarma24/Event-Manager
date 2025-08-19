'use client'

import { useEffect, useMemo, useState } from 'react'

type EventItem = {
  id: string
  name: string
  date: string
}

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [search, setSearch] = useState('')

  // Optional: load from localStorage
  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem('events') : null
      if (raw) {
        const parsed = JSON.parse(raw) as EventItem[]
        if (Array.isArray(parsed)) setEvents(parsed)
      }
    } catch {}
  }, [])

  // Optional: persist to localStorage
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('events', JSON.stringify(events))
      }
    } catch {}
  }, [events])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return events
    return events.filter((e) => e.name.toLowerCase().includes(term))
  }, [events, search])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !date) return
    const item: EventItem = { id: crypto.randomUUID(), name: name.trim(), date }
    setEvents((prev) => [...prev, item])
    setName('')
    setDate('')
  }

  function handleDelete(id: string) {
    setEvents((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Event Manager</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Event Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none"
            placeholder="e.g. Team Sync"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            type="date"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-indigo-600 p-2 font-medium text-white hover:bg-indigo-700"
        >
          Add Event
        </button>
      </form>

      <div className="mt-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name (optional)"
          className="block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <ul className="mt-6 space-y-2">
        {filtered.map((ev) => (
          <li key={ev.id} className="flex items-center justify-between rounded-md border border-gray-200 p-3">
            <span>
              {ev.name} – {ev.date}
            </span>
            <button
              onClick={() => handleDelete(ev.id)}
              className="text-red-600 hover:text-red-700"
            >
              Delete
            </button>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="text-sm text-gray-500">No events yet.</li>
        )}
      </ul>
    </main>
  )
}


