import Header from '@/components/layout/Header'

export default function PrivacyPage() {
  return (
    <>
      <Header title="سياسة الخصوصية والشروط" showBack showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="space-y-4">
          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">سياسة الخصوصية</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              نحن في موقع نور الهدى نلتزم بحماية خصوصية زوارنا. هذه السياسة توضح كيفية جمع واستخدام
              وحماية معلوماتك الشخصية عند استخدامك للموقع.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">المعلومات التي نجمعها</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              قد نقوم بجمع بعض المعلومات مثل اسم المستخدم والبريد الإلكتروني عند التواصل معنا
              عبر نموذج الاتصال. لا نقوم بجمع أي معلومات حساسة دون موافقتك.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">如何使用 المعلومات</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              نستخدم معلوماتك فقط لتحسين تجربتك على الموقع والرد على استفساراتك.
              لا نقوم بمشاركة معلوماتك مع أطراف ثالثة.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">الكوكيز</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              نستخدم ملفات تعريف الارتباط (كوكيز) لتحسين أداء الموقع وتجربة المستخدم.
              يمكنك التحكم في إعدادات الكوكيز من متصفحك.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">الشروط والأحكام</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              باستخدامك لهذا الموقع، فإنك توافق على شروط الاستخدام الخاصة بنا.
              جميع المحتويات المنشورة هي لأغراض تعليمية ودعوية. يمنع نسخ المحتوى
              دون ذكر المصدر.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-4">
            <h3 className="text-base font-bold text-on-surface mb-2">اتصل بنا</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              إذا كان لديك أي استفسار حول سياسة الخصوصية، يمكنك التواصل معنا من
              خلال صفحة <a href="/contact" className="text-primary font-medium">اتصل بنا</a>.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
