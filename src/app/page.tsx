import Link from 'next/link'
import Header from '@/components/layout/Header'
import SearchBar from '@/components/ui/SearchBar'
import SectionHeader from '@/components/ui/SectionHeader'
import ProphetCard from '@/components/ui/ProphetCard'
import { PROPHETS } from '@/lib/constants'

const featuredStories = [
  { id: 'musa', titleAr: 'قصة موسى', subtitleAr: 'عليه السلام', gradient: 'from-blue-900/80 to-emerald-800/40' },
  { id: 'yusuf', titleAr: 'قصة يوسف', subtitleAr: 'عليه السلام', gradient: 'from-amber-900/80 to-yellow-700/40' },
  { id: 'ibrahim', titleAr: 'قصة إبراهيم', subtitleAr: 'عليه السلام', gradient: 'from-orange-900/80 to-amber-700/40' },
]

const quickLinks = [
  { labelAr: 'شجرة الأنبياء', href: '/tree', icon: '🌳' },
  { labelAr: 'الخرائط', href: '/maps', icon: '🗺️' },
  { labelAr: 'التسلسل الزمني', href: '/maps#timeline', icon: '📅' },
  { labelAr: 'أتصل بنا', href: '/contact', icon: '📧' },
]

export default function HomePage() {
  return (
    <>
      <Header showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-primary mb-1">بسم الله الرحمن الرحيم</h2>
          <p className="text-sm text-on-surface-variant">منصة إسلامية شاملة تحتوي على قصص الأنبياء</p>
        </div>

        <div className="mb-6">
          <SearchBar />
        </div>

        <section className="mb-6">
          <SectionHeader title="قصص مميزة" href="/prophets" linkText="كل القصص" />
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {featuredStories.map((story) => (
              <Link
                key={story.id}
                href={`/story/${story.id}`}
                className={`relative flex-shrink-0 w-44 h-32 rounded-2xl bg-gradient-to-br ${story.gradient} p-4 flex flex-col justify-end overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10" />
                <h3 className="text-white font-bold text-base">{story.titleAr}</h3>
                <p className="text-white/70 text-xs">{story.subtitleAr}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <SectionHeader title="روابط سريعة" />
          <div className="grid grid-cols-4 gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center gap-1.5 p-3 bg-surface-container rounded-xl active:scale-95 transition-transform"
              >
                <span className="text-2xl">{link.icon}</span>
                <span className="text-[11px] font-medium text-on-surface text-center leading-tight">
                  {link.labelAr}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="الأنبياء" href="/prophets" linkText="عرض الكل" />
          <div className="grid grid-cols-2 gap-3">
            {PROPHETS.slice(0, 8).map((prophet, i) => (
              <ProphetCard
                key={prophet.id}
                id={prophet.id}
                nameAr={prophet.nameAr}
                nameEn={prophet.nameEn}
                description={`قصة ${prophet.nameAr} عليه السلام`}
                index={i}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
