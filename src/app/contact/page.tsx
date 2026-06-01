'use client'

import { useState } from 'react'
import Header from '@/components/layout/Header'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Header title="تواصل معنا" showBack showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="text-center mb-6">
          <p className="text-sm text-on-surface-variant">
            نرحب بتواصلكم واقتراحاتكم
          </p>
        </div>

        {submitted ? (
          <div className="bg-surface-container rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">✅</div>
            <h3 className="text-lg font-bold text-on-surface mb-2">شكراً لتواصلك!</h3>
            <p className="text-sm text-on-surface-variant">
              تم استلام رسالتك بنجاح، سنتواصل معك قريباً إن شاء الله
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1.5">
                الاسم
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-surface-container-high rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                placeholder="اسمك الكريم"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1.5">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 bg-surface-container-high rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                placeholder="بريدك الإلكتروني"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1.5">
                الموضوع
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-surface-container-high rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                placeholder="موضوع الرسالة"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-1.5">
                الرسالة
              </label>
              <textarea
                required
                rows={5}
                className="w-full px-4 py-3 bg-surface-container-high rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant outline-none focus:ring-2 focus:ring-primary/30 transition-shadow resize-none"
                placeholder="رسالتك..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-on-primary rounded-xl font-medium text-sm hover:bg-primary-light transition-colors active:scale-[0.98]"
            >
              إرسال
            </button>
          </form>
        )}

        <div className="mt-8 space-y-3">
          <div className="bg-surface-container rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-on-surface">البريد الإلكتروني</p>
              <p className="text-xs text-on-surface-variant">contact@nooralhuda.com</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
