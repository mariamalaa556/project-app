import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* 1. الخلفية الأساسية (أفتح درجة أزرق) */}
      <div className="fixed inset-0 z-[-2] bg-[#f0f9ff]"></div>

      {/* 2. الجرافيك التقني */}
      <div 
        className="fixed inset-0 z-[-1] opacity-20"
        style={{
          backgroundImage: `radial-gradient(#0ea5e9 0.6px, transparent 0.6px), linear-gradient(to right, #bae6fd 1px, transparent 1px), linear-gradient(to bottom, #bae6fd 1px, transparent 1px)`,
          backgroundSize: '24px 24px, 48px 48px, 48px 48px'
        }}
      ></div>

      {/* 3. الكارت الرئيسي (أزرق فاتح "Baby Blue" ناعم) */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-sky-100/90 backdrop-blur-xl p-10 md:p-16 rounded-[50px] border border-white shadow-[0_20px_50px_rgba(14,165,233,0.1)] relative z-10">
        
        {/* النص الترحيبي */}
        <div className="text-right order-2 md:order-1">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-sky-900 mb-6 whitespace-nowrap">
            مرحباً بك في عالم <span className="text-sky-900">المستقبل</span>
          </h1>
          
          <p className="text-xl text-sky-800/80 mb-10 leading-relaxed max-w-lg">
            اكتشف أسرار الذكاء الاصطناعي، تعلم أنواعه، وطبق تقنياته في دروس تفاعلية مبسطة وممتعة <span className="font-bold text-sky-900">صممت من أجلك</span>.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-start">
            {/* زر "ابدأ" بلونه الأصلي الزاهي */}
            <Link 
              href="/sections" 
              className="bg-sky-500 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-sky-600 transition-all shadow-lg shadow-sky-200 active:scale-95 flex items-center gap-2"
            >
              <span>ابدأ التعلم الآن</span>
              <span>🚀</span>
            </Link>
            <Link 
              href="/about" 
              className="bg-white text-sky-600 border-2 border-sky-200 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-sky-50 transition-all active:scale-95 shadow-sm"
            >
              عن المنصة
            </Link>
          </div>
        </div>

        {/* الروبوت */}
        <div className="flex justify-center order-1 md:order-2">
          <div className="relative animate-bounce [animation-duration:3s] select-none">
            {/* توهج خلف الروبوت لتمييزه فوق الأزرق الفاتح */}
            <div className="absolute inset-0 bg-white rounded-full blur-3xl opacity-60"></div>
            
            <svg 
              viewBox="0 0 200 200" 
              className="relative w-48 h-[200px] md:w-[320px] md:h-[320px]"
            >
              <rect x="40" y="60" width="120" height="90" rx="30" fill="#ffffff" stroke="#0EA5E9" strokeWidth="4"/>
              <circle cx="75" cy="100" r="15" fill="#0EA5E9"/>
              <circle cx="125" cy="100" r="15" fill="#0EA5E9"/>
              <circle cx="80" cy="95" r="5" fill="#0c4a6e"/>
              <circle cx="130" cy="95" r="5" fill="#0c4a6e"/>
              <path d="M85 130 Q100 140 115 130" stroke="#0EA5E9" strokeWidth="4" fill="none" strokeLinecap="round"/>
              <rect x="95" y="30" width="10" height="30" rx="5" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="2"/>
              <circle cx="100" cy="25" r="8" fill="#0EA5E9"/>
              <rect x="25" y="90" width="15" height="40" rx="7" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="2"/>
              <rect x="160" y="90" width="15" height="40" rx="7" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="2"/>
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
}