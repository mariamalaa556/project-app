import Link from "next/link";

export default function Section5() {
  const benefits = [
    { text: "تقديم الدعم الشخصي وتنفيذ المهام اليومية.", icon: "🤝" },
    { text: "جعل الألعاب أكثر متعة وتفاعلية.", icon: "🎮" },
    { text: "ابتكار حلول النقل الذكي (السيارات الذكية).", icon: "🚀" },
    { text: "تحسين الرعاية الصحية وتسهيل التواصل.", icon: "🏥" }
  ];

  return (
    <section className="max-w-6xl mx-auto space-y-16 pb-12" dir="rtl">
      {/* رأس القسم */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-blue-800 inline-block relative">
          تحسين الخدمات اليومية
          <span className="absolute -bottom-2 left-0 w-full h-2 bg-blue-100 rounded-full -z-10"></span>
        </h2>
        <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">
          يساعد الذكاء الاصطناعي بشكل كبير في تحسين جودة الخدمات وتسهيل حياة البشر من خلال تقنيات مبتكرة.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* محتوى النقاط - جهة اليمين */}
        <div className="w-full lg:w-1/2 space-y-6 order-2 lg:order-1">
          {benefits.map((item, i) => (
            <div 
              key={i} 
              className="group flex items-center gap-6 p-6 bg-white border border-blue-50 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-x-2"
            >
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-blue-100 group-hover:rotate-6 transition-transform">
                {item.icon}
              </div>
              <p className="text-xl font-bold text-gray-800 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* منطقة الصورة - جهة اليسار (إطار متكيف) */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center p-4">
          <div className="relative group w-fit h-fit"> {/* w-fit تجعل الإطار على مقاس الصورة */}
            {/* إطار ديكوري خلفي */}
            <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500 opacity-20"></div>
            
            <div className="relative bg-white rounded-[2.5rem] border-4 border-white shadow-2xl overflow-hidden flex items-center justify-center">
              <img
                src="/images/service.jpeg"
                alt="AI Services"
                className="max-w-full h-auto max-h-[500px] object-contain transition-all duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center pt-16 border-t border-gray-100">
        <Link 
          href="/section4" 
          className="group flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-2xl border-2 border-blue-50 hover:border-blue-500 transition-all font-bold text-lg"
        >
          <svg className="w-6 h-6 rotate-180 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <span>السابق</span>
        </Link>

        <Link 
          href="/section6" 
          className="group flex items-center gap-3 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all text-lg"
        >
          <span>القسم التالي: تدريب النموذج</span>
          <svg className="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}