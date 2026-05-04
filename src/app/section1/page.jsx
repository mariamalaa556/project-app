import Link from "next/link";

export default function Section1() {
  return (
    <section className="max-w-4xl mx-auto space-y-8" dir="rtl">
      {/* بطاقة المحتوى الأساسية */}
      <div className="bg-blue-50 py-10 p-8 md:p-12 rounded-3xl overflow-hidden shadow-xl border-r-8 border-blue-500">
        <h2 className="text-3xl font-bold text-blue-800 mb-8 underline decoration-blue-200 underline-offset-8">
          ما هو الذكاء الاصطناعي Artificial Intelligence؟
        </h2>
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <p className="text-xl leading-loose text-justify text-gray-700">
            هو قدرة الآلات والأنظمة الحاسوبية على محاكاة القدرات الذهنية البشرية وأنماط عملها، ويتضمن ذلك قدرة النظام على التفكير والإبداع وحل المشكلات المعقدة والتعلم والتكيف مع مختلف المواقف.
          </p>
          
          <div className="rounded-2xl overflow-hidden shadow-lg bg-white p-2">
            <img
              src="/images/ai.avif"
              alt="مفهوم الذكاء الاصطناعي"
              className="w-full h-auto rounded-xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* أزرار التنقل الاحترافية */}
      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        {/* زر السابق - يعود للرئيسية لأن هذا هو القسم الأول */}
        <Link 
          href="/" 
          className="group flex items-center gap-2 px-6 py-3 bg-white text-gray-600 rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300"
        >
          <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <span className="font-semibold">السابق</span>
        </Link>

       <Link 
          href="/section2" 
          className="group flex items-center gap-3 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all text-lg"
        >
          <span>القسم التالي: انواع الذكاء الاصطناعي</span>
          <svg className="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </section> 
      );
}