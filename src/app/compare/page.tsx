import CompareTable from '@/components/CompareTable'

export default function ComparePage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-white mb-2">Compare Cars</h1>
      <p className="text-zinc-500 text-sm mb-8">
        Select 2-4 cars from search results to compare them side by side
      </p>
      <CompareTable />
    </div>
  )
}
