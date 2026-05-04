import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4" dir="rtl">
      {/* زر الرجوع */}
      <Link href="/" className="text-sky-600 hover:text-sky-700 mb-8 inline-flex items-center gap-2 font-bold transition-colors">
        <span>←</span>
        <span>العودة للرئيسية</span>
      </Link>

      <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
        {/* هيدر الصفحة */}
        <div className="bg-gradient-to-r from-blue-800 to-sky-600 p-12 text-white text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4">عن المنصة التعليمية</h1>
          <p className="text-xl opacity-90 font-medium">خطوتك الأولى نحو إتقان تكنولوجيا المستقبل</p>
        </div>

        <div className="p-8 md:p-14 space-y-16">
          
          {/* رؤية المشروع */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-6 border-r-4 border-blue-600 pr-4">رؤية المشروع</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              تم تصميم هذه المنصة لتبسيط مفاهيم الذكاء الاصطناعي المعقدة وجعلها في متناول الطلاب بشكل تفاعلي. 
              نحن نؤمن بأن فهم التقنيات الحديثة هو الركيزة الأساسية للابتكار في العصر الرقمي.
            </p>
          </section>

          {/* بيانات الطالبة والإشراف في كروت أنيقة */}
          <section className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-sky-50 to-white p-8 rounded-[32px] border border-sky-100 shadow-sm">
              <h3 className="text-lg font-bold text-sky-800 mb-4 opacity-70">إعداد الطالبة</h3>
              <p className="text-3xl font-black text-slate-800">مريم علاء محمد</p>
              <p className="text-sky-600 font-bold mt-2">كلية التربية النوعية</p>
              <p className="text-slate-500">قسم تكنولوجيا التعليم</p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4 opacity-70">تحت إشراف</h3>
              <ul className="space-y-3 text-xl font-black text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                  د/ محمد عادل
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-sky-400 rounded-full"></span>
                  د/ أمل حسان
                </li>
              </ul>
            </div>
          </section>

          {/* التواصل */}
          <section className="text-center bg-slate-900 p-10 rounded-[40px] text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xl font-bold mb-4 opacity-60">للتواصل والاستفسار</h2>
              <a href="mailto:ariamalaa55666@gmail.com" className="text-2xl md:text-3xl font-black text-sky-400 hover:text-white transition-colors">
                mariamalaa55666@gmail.com
              </a>
            </div>
          </section>

          {/* أيقونة الذكاء الاصطناعي (بدل الصور "المعفنة") */}
          <div className="pt-10 flex flex-col items-center justify-center">
             <div className="bg-sky-50 p-10 rounded-full mb-6">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
                  <path d="M12 8V4H8" />
                  <rect width="16" height="12" x="4" y="8" rx="2" />
                  <path d="M2 14h2" />
                  <path d="M20 14h2" />
                  <path d="M15 13v2" />
                  <path d="M9 13v2" />
                </svg>
             </div>
             <h3 className="text-slate-800 font-black text-2xl">منصة ذكية متكاملة</h3>
             <p className="text-slate-400 mt-2">صُنعت بشغف لتعزيز مهارات المستقبل</p>
          </div>

        </div>
      </div>
      
      <footer className="mt-12 text-center text-slate-400 font-medium">
        <p>© 2026 جميع الحقوق محفوظة - مريم علاء محمد</p>
      </footer>
    </div>
  );
}