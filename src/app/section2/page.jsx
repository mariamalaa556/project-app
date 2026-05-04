import React from 'react';
import Link from 'next/link';

export default function AiTypesPage() {
  const aiTypes = [
    {
      title: 'الذكاء الاصطناعي الضيق (Narrow AI)',
      icon: '🎯',
      text: 'يركز على مهمة محددة مثل لعب الشطرنج أو التعرف على الوجوه، وهو النوع الأكثر انتشاراً حالياً.',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-500',
      titleColor: 'text-orange-800'
    },
    {
      title: 'الذكاء الاصطناعي العام (GAI)',
      icon: '🧠',
      text: 'يحاكي القدرات الذهنية للإنسان في التفكير والتعلم، ويمكنه أداء أي مهمة فكرية يستطيع الإنسان القيام بها.',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-600',
      titleColor: 'text-blue-900'
    },
    {
      title: 'الذكاء الاصطناعي الفائق (SAI)',
      icon: '⚡',
      text: 'نوع افتراضي يتجاوز ذكاء البشر في جميع المجالات، بما في ذلك الإبداع العلمي والحكمة العامة.',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-600',
      titleColor: 'text-green-800'
    } // تم إغلاق الكائن والمصفوفة هنا
  ];

  return (
    <div className="min-h-screen bg-white-50 pt-24 pb-12 px-4" dir="rtl">
      
      <section className="bg-blue-50 py-10 p-8 md:p-12 rounded-3xl overflow-hidden shadow-xl border-r-8 border-blue-500">
        
        {/* العنوان في المنتصف */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-blue-800 mb-8 underline decoration-blue-200 underline-offset-8">أنواع الذكاء الاصطناعي</h1>
          <div className="w-24 h-1.5 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col items-center justify-center w-full">
          {/* الكروت */}
          <div className="w-full max-w-2xl space-y-6">
            {aiTypes.map((type, index) => (
              <div
                key={index}
                className={`${type.bgColor} border-r-8 ${type.borderColor} p-6 rounded-2xl shadow-sm`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-4xl">{type.icon}</span>
                  <h3 className={`text-2xl font-bold ${type.titleColor}`}>
                    {type.title}
                  </h3>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {type.text}
                </p>
              </div>
            ))}
          </div>

          {/* قسم الفيديو التوضيحي */}
          <div className="flex flex-col items-center mt-12 w-full"> 
            <div className="flex justify-center mb-6">
              <button className="flex items-center gap-2 px-6 py-2 bg-white border border-gray-200 text-gray-700 rounded-full shadow-sm font-medium text-sm">
                  فيديو توضيحي
              </button>
            </div>

            <div className="w-[85%] max-w-2xl overflow-hidden rounded-2xl shadow-xl border-4 border-white bg-black">
              <div className="aspect-video">
                <video 
                  className="w-full h-full"
                  controls 
                  preload="metadata"
                >
                  <source src="/videos/video1.mp4" type="video/mp4" />
                  متصفحك لا يدعم تشغيل الفيديو.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-12 pt-6 border-t border-gray-200">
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
          href="/section3"
          className="group flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
        >
          <span className="font-semibold text-lg">القسم التالي: تطبيقات الذكاء الاصطناعي</span>
          <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
