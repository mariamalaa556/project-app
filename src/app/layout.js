"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const isActive = (path) => pathname === path;

  // مصفوفة الأقسام الستة المستخرجة من تحليل المحتوى
  const sections = [
    { href: "/section1", label: "القسم 1: المفهوم" },
    { href: "/section2", label: "القسم 2: الأنواع" },
    { href: "/section3", label: "القسم 3: التطبيقات" },
    { href: "/section4", label: "القسم 4: المجالات" },
    { href: "/section5", label: "القسم 5: تحسين الخدمات" },
    { href: "/section6", label: "القسم 6: تدريب النموذج" },
  ];

  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 text-gray-900 antialiased font-sans">
        <nav className="bg-sky-500 p-4 text-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            {/* العنوان */}
            <h1 className="text-xl font-bold">مستقبلك مع الذكاء الاصطناعي</h1>
            
            <div className="flex items-center gap-6">
              {/* الرئيسية */}
              <Link 
                href="/" 
                className={`transition ${isActive("/") ? "border-b-2 border-white font-bold" : "hover:text-sky-100"}`}
              >
                الرئيسية
              </Link>

              {/* القائمة المنسدلة للأقسام */}
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  className="flex items-center gap-1 hover:text-sky-100 transition focus:outline-none"
                >
                 الأقسام
                  <svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* محتوى القائمة المنسدلة */}
                {isDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-[100] border border-gray-100"
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    {sections.map((section) => (
                      <Link
                        key={section.href}
                        href={section.href}
                        onClick={() => setIsDropdownOpen(false)}
                        className={`block px-4 py-2 text-sm transition ${
                          isActive(section.href) 
                            ? "bg-sky-50 text-sky-600 font-bold" 
                            : "text-gray-700 hover:bg-sky-500 hover:text-white"
                        }`}
                      >
                        {section.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* الاختبار */}
              <Link 
                href="/exam" 
                className={`transition ${isActive("/exam") ? "border-b-2 border-white font-bold" : "hover:text-sky-100"}`}
              >
                الاختبار
              </Link>

              {/* حول */}
              <Link 
                href="/about" 
                className={`transition ${isActive("/about") ? "border-b-2 border-white font-bold" : "hover:text-sky-100"}`}
              >
                حول
              </Link>
            </div>
          </div>
        </nav>

        <main className="container mx-auto py-10 px-4">
          {children}
        </main>
      </body>
    </html>
  );
}