import Link from 'next/link';

export default function SectionsPage() {
  const lessons = [
    { id: 1, title: "مفهوم الذكاء الاصطناعي", icon: "🧠", color: "border-blue-600 hover:bg-blue-50/50", btnColor: "bg-blue-600" },
    { id: 2, title: "أنواع الذكاء الاصطناعي", icon: "🤖", color: "border-orange-500 hover:bg-orange-50/50", btnColor: "bg-orange-500" },
    { id: 3, title: "تطبيقات الذكاء الاصطناعي", icon: "📱", color: "border-purple-600 hover:bg-purple-50/50", btnColor: "bg-purple-600" },
    { id: 4, title: "مجالات الذكاء الاصطناعي", icon: "🌐", color: "border-indigo-600 hover:bg-indigo-50/50", btnColor: "bg-indigo-600" },
    { id: 5, title: "تحسين الخدمات اليومية", icon: "✨", color: "border-teal-500 hover:bg-teal-50/50", btnColor: "bg-teal-500" },
    { id: 6, title: "تدريب نموذج ذكي", icon: "💻", color: "border-green-600 hover:bg-green-50/50", btnColor: "bg-green-600" },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 py-16 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* رأس الصفحة - تم تعديل اللون هنا */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-950 mb-4">
            منصة تعلم الذكاء الاصطناعي
          </h1>
          <p className="text-xl text-slate-600 font-medium">اختر درساً لتبدأ رحلتك التعليمية</p>
        </div>

        {/* شبكة الدروس */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <Link 
              key={lesson.id} 
              href={`/section${lesson.id}`} 
              className={`group relative p-8 bg-white rounded-[32px] shadow-sm border-r-8 ${lesson.color} transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl flex flex-col items-start text-right overflow-hidden`}
            >
              {/* أيقونة الدرس */}
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {lesson.icon}
              </div>

              <h3 className="text-slate-400 font-bold mb-2">القسم {lesson.id}</h3>
              
              <h2 className="text-2xl font-black text-slate-800 mb-8 group-hover:text-blue-600 transition-colors">
                {lesson.title}
              </h2>

              {/* الزر الاحترافي (يظهر عند Hover) */}
              <div className={`w-full flex items-center justify-between py-3 px-6 rounded-2xl text-white font-bold 
                opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 
                transition-all duration-500 ease-out shadow-md ${lesson.btnColor}`}>
                <span>ابدأ الآن</span>
                <span className="text-xl group-hover:translate-x-[-4px] transition-transform">←</span>
              </div>
            </Link>
          ))}
        </div>

        {/* زر الاختبار النهائي */}
        <div className="mt-20 text-center border-t border-slate-200 pt-12">
          <Link 
            href="/exam" 
            className="inline-flex items-center gap-4 bg-slate-900 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-black transition-all hover:scale-105 shadow-2xl group"
          >
            <span className="text-2xl">📝</span>
            <span>انتقل للاختبار النهائي</span>
            <span className="opacity-50 group-hover:translate-x-[-5px] transition-transform">←</span>
          </Link>
        </div>
      </div>
    </div>
  );
}