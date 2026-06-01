'use client'

import Link from 'next/link'
import { SITE_NAME } from '@/lib/constants'

interface HeaderProps {
  title?: string
  showBack?: boolean
  showSearch?: boolean
}

export default function Header({ title, showBack, showSearch }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-outline-variant/30">
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => window.history.back()}
              className="p-1 -ml-1 text-on-surface-variant"
              aria-label="رجوع"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {title ? (
            <h1 className="text-lg font-bold text-on-surface">{title}</h1>
          ) : (
            <Link href="/" className="text-xl font-bold text-primary">
              {SITE_NAME}
            </Link>
          )}
        </div>
        {showSearch && (
          <Link
            href="/search"
            className="p-2 text-on-surface-variant hover:text-primary transition-colors"
            aria-label="بحث"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>
        )}
      </div>
    </header>
  )
}
