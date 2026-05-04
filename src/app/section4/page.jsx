import Link from "next/link";

export default function Section4() {
  const fields = [
    { name: "التعلم الآلي", icon: "🧠", desc: "Machine Learning" },
    { name: "معالجة اللغة الطبيعية", icon: "💬", desc: "NLP" },
    { name: "الرؤية الكمبيوترية", icon: "👁️", desc: "Computer Vision" },
    { name: "الروبوتات", icon: "🤖", desc: "Robotics" },
    { name: "الأنظمة الخبيرة", icon: "⚖️", desc: "Expert Systems" },
    { name: "التعلم العميق", icon: "🌊", desc: "Deep Learning" }
  ];

  return (
    <section className="max-w-5xl mx-auto space-y-16 pb-10" dir="rtl">
      {/* عنوان القسم */}
      <div className="relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-blue-800 mb-4 inline-block relative">
            مجالات الذكاء الاصطناعي
            <span className="absolute -bottom-2 left-0 w-full h-2 bg-blue-100 rounded-full -z-10"></span>
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            يتفرع الذكاء الاصطناعي إلى عدة مجالات تكنولوجية تشكل أساس الابتكار الرقمي الحالي.
          </p>
        </div>
      </div>

      {/* شبكة المجالات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {fields.map((field, i) => (
          <div 
            key={i} 
            className="group relative bg-white border border-blue-50 p-8 rounded-[2.5rem] shadow-lg transition-all duration-500 hover:shadow-blue-200/50 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
          >
            <span className="absolute -top-4 -right-2 text-8xl font-black text-blue-50 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
              0{i + 1}
            </span>

            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-inner">
                {field.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                {field.name}
              </h3>
              <p className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">
                {field.desc}
              </p>
              <div className="mt-6 w-12 h-1.5 bg-blue-100 rounded-full group-hover:w-full group-hover:bg-blue-500 transition-all duration-700"></div>
            </div>
          </div>
        ))}
      </div>

     {/* قسم الفيديو المصغر والمعدل */}
      <div className="flex justify-center mt-20">
        <div className="relative p-1 bg-gradient-to-tr from-blue-600 to-indigo-900 rounded-[2.5rem] shadow-2xl overflow-hidden w-full max-w-3xl">
          <div className="bg-white/95 backdrop-blur-sm p-6 md:p-10 rounded-[2.3rem]">
            <div className="text-center mb-6">
              <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">فيديو توضيحي</span>
              <h3 className="text-2xl font-black text-gray-900 mt-3">شاهد الفيديو التالي لفهم أعمق للمجالات</h3>
              <p className="text-gray-500 mt-2 italic text-sm">ملاحظة: هذا الفيديو توضيحي للمحتوى التعليمي المذكور أعلاه</p>
            </div>
            
            {/* مشغل الفيديو بحجم أصغر ومحدد */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-black">
              <video 
                className="w-full h-full object-contain"
                controls
                preload="metadata"
              >
                <source src="/videos/fields.mp4" type="video/mp4" />
                
              </video>
            </div>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center pt-12 border-t border-gray-100">
        <Link 
          href="/section3" 
          className="group flex items-center gap-2 px-6 py-3 bg-white text-gray-600 rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300"
        >
          <svg className="w-5 h-5 transition-transform rotate-180 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <span className="font-semibold">السابق</span>
        </Link>

        <Link 
          href="/section5" 
          className="group flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
        >
          <span className="font-semibold text-lg">القسم التالي: خدمات الذكاء الاصطناعي</span>
          <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}