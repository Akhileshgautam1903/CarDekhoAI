const STORAGE_KEY = 'savedCarIds'

export function getSavedCarIds(): number[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function isCarSaved(id: number): boolean {
  return getSavedCarIds().includes(id)
}

export function toggleSaveCar(id: number): boolean {
  const saved = getSavedCarIds()
  const index = saved.indexOf(id)
  if (index >= 0) {
    saved.splice(index, 1)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    return false
  } else {
    saved.push(id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    return true
  }
}
