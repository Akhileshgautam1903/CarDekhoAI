'use client'

import { useRouter } from 'next/navigation'

export default function NavLinks() {
  const router = useRouter()

  function handleBrowse() {
    const lastSearch = sessionStorage.getItem('lastSearchUrl')
    router.push(lastSearch || '/results')
  }

  return (
    <nav className="flex items-center gap-6 text-sm text-zinc-400">
      <button
        onClick={handleBrowse}
        className="hover:text-white transition-colors cursor-pointer bg-transparent border-none"
      >
        Browse
      </button>
      <a href="/saved" className="hover:text-white transition-colors">Saved</a>
      <a href="/compare" className="hover:text-white transition-colors">Compare</a>
    </nav>
  )
}
