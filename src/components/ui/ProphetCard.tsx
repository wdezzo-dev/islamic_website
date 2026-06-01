import Link from 'next/link'

interface ProphetCardProps {
  id: string
  nameAr: string
  nameEn: string
  description: string
  index: number
}

const gradients = [
  'from-emerald-900/70 to-emerald-700/30',
  'from-amber-900/70 to-amber-700/30',
  'from-teal-900/70 to-teal-700/30',
  'from-green-900/70 to-green-700/30',
  'from-yellow-900/70 to-yellow-700/30',
]

export default function ProphetCard({ id, nameAr, nameEn, description, index }: ProphetCardProps) {
  return (
    <Link
      href={`/story/${id}`}
      className="block rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform"
    >
      <div className={`relative h-40 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-end p-4`}>
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10" />
        <div>
          <h3 className="text-xl font-bold text-white">{nameAr}</h3>
          <p className="text-sm text-white/80">{nameEn}</p>
        </div>
      </div>
      <div className="bg-surface-container p-3">
        <p className="text-sm text-on-surface-variant line-clamp-2 leading-relaxed">{description}</p>
      </div>
    </Link>
  )
}
