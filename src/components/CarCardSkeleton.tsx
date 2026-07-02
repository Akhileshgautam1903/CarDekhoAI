export default function CarCardSkeleton() {
  return (
    <div className="bg-zinc-800/60 border border-zinc-700/50 rounded-xl overflow-hidden animate-pulse">
      <div className="h-44 bg-zinc-800 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-zinc-700/50" />
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="h-5 w-40 bg-zinc-700/50 rounded" />
            <div className="h-3 w-24 bg-zinc-700/30 rounded" />
          </div>
          <div className="h-5 w-16 bg-zinc-700/50 rounded" />
        </div>
        <div className="h-3 w-full bg-zinc-700/30 rounded" />
        <div className="flex gap-2">
          <div className="h-5 w-14 bg-zinc-700/40 rounded-md" />
          <div className="h-5 w-16 bg-zinc-700/40 rounded-md" />
          <div className="h-5 w-20 bg-zinc-700/40 rounded-md" />
        </div>
        <div className="flex gap-2">
          <div className="h-3 w-16 bg-zinc-700/30 rounded" />
          <div className="h-3 w-12 bg-zinc-700/30 rounded" />
          <div className="h-3 w-20 bg-zinc-700/30 rounded" />
        </div>
        <div className="h-8 w-full bg-zinc-700/40 rounded-lg" />
      </div>
    </div>
  )
}
