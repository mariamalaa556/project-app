import Link from "next/link";

export default function Section6() {
  const steps = [
    { name: "تعريف الفئات", tool: "Classes", desc: "تحديد المجموعات التي نريد من البرنامج تمييزها." },
    { name: "جمع البيانات", tool: "Data Collection", desc: "استخدام الكاميرا أو رفع ملفات لتدريب النموذج." },
    { name: "تدريب النموذج", tool: "Train Model", desc: "معالجة البيانات ليتعلم الذكاء الاصطناعي الأنماط." },
    { name: "الاختبار النهائي", tool: "Preview & Export", desc: "تجربة دقة النموذج قبل استخدامه في مشروعك." }
  ];

  return (
    <section className="max-w-6xl mx-auto space-y-12 pb-12" dir="rtl">
      
      {/* رأس القسم مع شرح إضافي */}
      <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border-b-8 border-blue-600 text-center space-y-6">
        <h2 className="text-4xl font-black text-blue-900">
          كيف نصنع ذكاءً اصطناعيًا؟
        </h2>
        <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
          من خلال أداة <span className="text-blue-600 font-bold">Teachable Machine</span>، يمكننا تدريب الحاسوب على رؤية العالم كما نراه، دون الحاجة لكتابة سطر برمجي واحد.
        </p>
        
        {/* خطوات التدريب بتصميم جديد */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          {steps.map((step, i) => (
            <div key={i} className="relative p-6 rounded-3xl bg-blue-50 border-2 border-transparent hover:border-blue-200 transition-all group">
              <div className="absolute -top-4 right-4 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                {i + 1}
              </div>
              <h3 className="font-bold text-blue-900 text-lg mb-2 mt-2">{step.name}</h3>
              <p className="text-blue-500 text-xs font-mono mb-3 uppercase tracking-wider">{step.tool}</p>
              <p className="text-gray-500 text-sm leading-tight">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* قسم الفيديو التعليمي */}
      <div className="flex flex-col items-center space-y-6">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-blue-100 text-blue-700 rounded-full font-bold text-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
          </span>
          مشاهدة الطريقة عملياً
        </div>

        <div className="w-full max-w-4xl bg-white p-4 rounded-[2.5rem] shadow-xl border-4 border-white overflow-hidden">
          <div className="aspect-video rounded-[1.8rem] overflow-hidden bg-gray-900 shadow-inner relative">
            <video 
              className="w-full h-full object-cover"
              controls
              preload="metadata"
            >
              <source src="/videos/program.MP4" />
            </video>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-100">
        <Link 
          href="/section5" 
          className="group flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-2xl border-2 border-blue-50 hover:border-blue-500 transition-all font-bold text-lg"
        >
          <svg className="w-6 h-6 rotate-180 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <span>السابق</span>
        </Link>

 <Link 
          href="/exam" 
          className="group flex items-center gap-3 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all text-lg"
        >
          <span>ابدأ الاختبار النهائي </span>
          <svg className="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
 
       