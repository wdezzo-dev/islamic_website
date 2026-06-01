import Header from '@/components/layout/Header'

export default function AboutPage() {
  return (
    <>
      <Header title="عن الموقع" showBack showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary mb-2">نور الهدى</h2>
          <p className="text-sm text-on-surface-variant">منصة إسلامية شاملة</p>
        </div>

        <div className="space-y-4">
          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">نبذة عن الموقع</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              موقع نور الهدى هو منصة إسلامية تهدف إلى نشر قصص الأنبياء عليهم السلام بأسلوب عصري وجذاب.
              نستخدم أحدث التقنيات لتقديم محتوى تفاعلي يشمل الخرائط التفاعلية، التسلسل الزمني،
              وشجرة الأنبياء، مع إمكانية الاستماع للقصص بصوت عالي الجودة.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">مميزات الموقع</h3>
            <ul className="space-y-3">
              {[
                { icon: '📖', text: 'قصص الأنبياء كاملة مع التفاصيل' },
                { icon: '🗺️', text: 'خرائط تفاعلية لأماكن الأنبياء' },
                { icon: '🌳', text: 'شجرة عائلة الأنبياء' },
                { icon: '📅', text: 'خط زمني للأحداث' },
                { icon: '🎧', text: 'استماع للقصص' },
                { icon: '🔍', text: 'بحث متقدم في المحتوى' },
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-on-surface-variant">
                  <span className="text-lg">{feature.icon}</span>
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">مصادر المحتوى</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              نعتمد في محتوى الموقع على القرآن الكريم والسنة النبوية الشريفة،
              وكتب التفسير والتاريخ الإسلامي الموثوقة.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">تواصل معنا</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              يمكنك التواصل معنا عبر صفحة <a href="/contact" className="text-primary font-medium">اتصل بنا</a> لأي استفسارات أو اقتراحات.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
