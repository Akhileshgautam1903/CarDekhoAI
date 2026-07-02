import SearchInput from '@/components/SearchInput'
import SuggestionChips from '@/components/SuggestionChips'

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-medium mb-6">
          AI-Powered Recommendations
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
          Find Your
          <span className="text-emerald-500 block sm:inline ml-2">Perfect Car</span>
        </h1>
        <p className="text-lg text-zinc-400 max-w-xl mx-auto">
          Tell us what you&apos;re looking for in plain English and our AI will find the best matches for you.
        </p>
      </div>

      <SearchInput />
      <p className="text-xs text-zinc-500 text-center mt-3 max-w-lg mx-auto">
        Tip: mention budget, fuel type, body type, and must-have features for best results
      </p>
      <SuggestionChips />

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto w-full">
        {[
          { icon: '🎯', title: 'Smart Matching', desc: 'AI understands your needs and finds cars that truly fit' },
          { icon: '⚡', title: 'Instant Results', desc: 'Get personalized recommendations in seconds' },
          { icon: '📊', title: 'Side-by-Side', desc: 'Compare specs, features, and ratings effortlessly' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="text-center p-4">
            <div className="text-2xl mb-2">{icon}</div>
            <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
            <p className="text-zinc-500 text-xs">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
