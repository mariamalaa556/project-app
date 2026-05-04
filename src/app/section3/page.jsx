"use client";
import { useState } from "react";
import Link from "next/link";
import { secureHeapUsed } from "crypto";

export default function Section3() {
  const [activeVideo, setActiveVideo] = useState(null);

  const apps = [
    { 
      name: "المساعد الشخصي", 
      detail: "فهم الاوامر وتنفيذ المهام اليومية بذكاء.",
      icon: "🎙️",
      color: "from-blue-500 to-cyan-400",
      videoUrl: "/videos/help.mp4" 
    },
    { 
      name: "الالعاب الذكية", 
      detail: "شخصيات تتعلم وتتطور لتجعل اللعب أكثر إثارة.",
      icon: "🎮",
      color: "from-purple-500 to-pink-500",
      videoUrl: "/videos/gam.mp4"
    },
    { 
      name: "السيارات الذكية", 
      detail: "أنظمة قيادة ذاتية تعتمد على استشعار البيئة المحيطة.",
      icon: "🚗",
      color: "from-orange-400 to-red-500",
      videoUrl: "/videos/car.mp4"
    },
    { 
      name: "المترجم الفوري", 
      detail: "كسر حاجز اللغات عبر ترجمة صوتية ونصية لحظية.",
      icon: "🌍",
      color: "from-emerald-400 to-teal-500",
      videoUrl: "/videos/translator.mp4"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto space-y-12 pb-20" dir="rtl">
      {/* رأس القسم */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-blue-800 mb-8 underline decoration-blue-200 underline-offset-8">
          تطبيقات الذكاء الاصطناعي
          <span className="absolute -bottom-2 left-0 w-full h-2 bg-indigo-200/50 rounded-full -z-10"></span>
        </h2>
        <p className="text-gray-500 text-xl italic font-medium">اضغط على أي كارت لمشاهدة فيديو الشرح الخاص به</p>
      </div>

      {/* شبكة الكروت التفاعلية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {apps.map((app, index) => (
          <button 
            key={index} 
            onClick={() => setActiveVideo(app)}
            className="group relative text-right w-full bg-white p-1 rounded-[2.5rem] shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl active:scale-95"
          >
            <div className={`h-full bg-gradient-to-br ${app.color} rounded-[2.2rem] p-10 text-white relative overflow-hidden`}>
              {/* أيقونة خلفية جمالية */}
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-150 transition-transform duration-700">
                <span className="text-9xl">{app.icon}</span>
              </div>

              <div className="bg-white/20 w-20 h-20 rounded-3xl flex items-center justify-center text-5xl mb-8 backdrop-blur-md group-hover:rotate-12 transition-transform shadow-inner border border-white/30">
                {app.icon}
              </div>
              
              {/* تكبير حجم النصوص هنا */}
              <h3 className="text-3xl font-bold mb-4 drop-shadow-lg">{app.name}</h3>
              <p className="text-white text-xl leading-relaxed mb-8 font-medium">
                {app.detail}
              </p>
              
              <div className="flex items-center gap-2 text-sm font-bold bg-white text-indigo-900 w-fit px-6 py-3 rounded-full shadow-lg transition-all group-hover:bg-indigo-900 group-hover:text-white">
                <span>▶️ تشغيل الفيديو</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Modal - النافذة المنبثقة للفيديو */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-indigo-950/80 backdrop-blur-xl transition-all">
          <div className="relative bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 z-10 bg-black/40 hover:bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all"
            >
              ✕
            </button>
            
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-2/3 aspect-video bg-black">
                <video 
                  className="w-full h-full"
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                ></video>
              </div>
              
              <div className="w-full md:w-1/3 p-10 flex flex-col justify-center bg-indigo-50 text-right">
                <div className="text-5xl mb-6">{activeVideo.icon}</div>
                <h3 className="text-3xl font-black text-indigo-900 mb-6">{activeVideo.name}</h3>
                <p className="text-indigo-700/80 text-xl leading-relaxed mb-10">
                  {activeVideo.detail}
                </p>
                <button 
                  onClick={() => setActiveVideo(null)}
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-colors shadow-xl"
                >
                  فهمت، عودة للدرس
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center pt-16 border-t border-indigo-100">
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
          href="/section4" 
          className="group flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
        >
          <span className="font-semibold text-lg">القسم التالي: مجالات الذكاء الاصطناعي</span>
          <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        </div>
    </section>

  );
}