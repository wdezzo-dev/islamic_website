import Link from 'next/link'

interface SectionHeaderProps {
  title: string
  href?: string
  linkText?: string
}

export default function SectionHeader({ title, href, linkText }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-bold text-on-surface">{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-medium text-primary">
          {linkText || 'عرض الكل'}
        </Link>
      )}
    </div>
  )
}
