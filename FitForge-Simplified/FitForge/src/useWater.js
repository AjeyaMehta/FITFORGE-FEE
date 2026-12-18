import { useEffect, useState } from 'react'

export function dayOf(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-')
}

function loadWater(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    const goal = Number.isSafeInteger(saved?.goal) && saved.goal > 0 ? saved.goal : 2000
    const entries = Array.isArray(saved?.entries) ? saved.entries.filter(entry =>
      Number.isSafeInteger(entry?.amount) && entry.amount > 0 && Number.isFinite(Date.parse(entry.time))
    ) : []
    return { goal, entries }
  } catch {
    return { goal: 2000, entries: [] }
  }
}

export function useWater(owner) {
  const key = 'fitforge-water-' + owner
  const [water, setWater] = useState(() => loadWater(key))
  const [now, setNow] = useState(() => new Date())
  const [saveFailed, setSaveFailed] = useState(false)

  // Use the browser's local date, including when the tab stays open overnight.
  useEffect(() => {
    const tomorrow = new Date(now)
    tomorrow.setHours(24, 0, 0, 0)
    const refresh = () => setNow(new Date())
    const timer = setTimeout(refresh, Math.max(0, tomorrow - Date.now()))
    window.addEventListener('focus', refresh)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [now])

  const today = dayOf(now)
  const entries = water.entries.filter(entry => dayOf(new Date(entry.time)) === today)
  const total = entries.reduce((sum, entry) => sum + entry.amount, 0)
  const progress = Math.min(100, total * 100 / water.goal)

  function save(next) {
    setWater(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
  }

  function add(ml) {
    if (!Number.isSafeInteger(ml) || ml < 1) return
    const time = new Date()
    const previous = dayOf(time) === today ? entries : []
    setNow(time)
    save({ ...water, entries: [{ amount: ml, time: time.toISOString() }, ...previous] })
  }

  function setGoal(goal) {
    if (!Number.isSafeInteger(goal) || goal < 1) return false
    save({ goal, entries })
    return true
  }

  function removeEntry(index) {
    const remaining = entries.filter((_, i) => i !== index)
    save({ ...water, entries: remaining })
  }

  return { water, now, entries, total, progress, saveFailed, add, save, setGoal, removeEntry }
}