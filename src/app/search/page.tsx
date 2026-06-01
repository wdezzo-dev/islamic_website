'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import SearchBar from '@/components/ui/SearchBar'
import { PROPHETS } from '@/lib/constants'

const mockResults = [
  { id: 'musa', titleAr: 'قصة موسى عليه السلام', type: 'story' as const, snippet: 'وُلِدَ مُوسَىٰ عَلَيْهِ السَّلَامُ فِي زَمَنِ فِرْعَوْنَ الَّذِي كَانَ يَذْبَحُ أَبْنَاءَ بَنِي إِسْرَائِيلَ...' },
  { id: 'yusuf', titleAr: 'قصة يوسف عليه السلام', type: 'story' as const, snippet: 'أَحْسَنَ الْقَصَصِ، قِصَّةُ يُوسُفَ عَلَيْهِ السَّلَامُ مِنَ الْجُبِّ إِلَى الْعَرْشِ...' },
  { id: 'ibrahim', titleAr: 'قصة إبراهيم عليه السلام', type: 'story' as const, snippet: 'خَلِيلُ اللَّهِ، بَنَى الْكَعْبَةَ مَعَ ابْنِهِ إِسْمَاعِيلَ...' },
  { id: 'nuh', titleAr: 'قصة نوح عليه السلام', type: 'story' as const, snippet: 'لَبِثَ فِي قَوْمِهِ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا يَدْعُوهُمْ...' },
  { id: 'muhammad', titleAr: 'قصة محمد صلى الله عليه وسلم', type: 'story' as const, snippet: 'خَاتَمُ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ، وُلِدَ فِي مَكَّةَ...' },
]

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState(mockResults)

  useEffect(() => {
    if (query) {
      const filtered = mockResults.filter(
        (r) => r.titleAr.includes(query)
      )
      setResults(filtered)
    } else {
      setResults([])
    }
  }, [query])

  return (
    <>
      <SearchBar defaultValue={query} autoFocus placeholder="ابحث عن قصة أو نبي..." />

      {query && (
        <div className="mt-4">
          <p className="text-sm text-on-surface-variant mb-3">
            نتيجة البحث عن: <span className="text-primary font-medium">{query}</span>
          </p>
          {results.length > 0 ? (
            <div className="space-y-3">
              {results.map((result) => (
                <Link
                  key={result.id}
                  href={`/story/${result.id}`}
                  className="block bg-surface-container rounded-xl p-4 active:scale-[0.99] transition-transform"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-medium text-on-surface">{result.titleAr}</h3>
                    <span className="text-[10px] text-primary bg-primary-container px-2 py-0.5 rounded-full">
                      قصة
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                    {result.snippet}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-on-surface-variant">لا توجد نتائج</p>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-on-surface mb-3">الأنبياء</h3>
          <div className="flex flex-wrap gap-2">
            {PROPHETS.slice(0, 10).map((p) => (
              <Link
                key={p.id}
                href={`/story/${p.id}`}
                className="px-3 py-1.5 bg-surface-container rounded-full text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                {p.nameAr}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default function SearchPage() {
  return (
    <>
      <Header title="البحث" showBack />
      <main className="px-4 pt-4 pb-6">
        <Suspense fallback={<div className="text-center py-8"><p className="text-on-surface-variant">جاري التحميل...</p></div>}>
          <SearchContent />
        </Suspense>
      </main>
    </>
  )
}
