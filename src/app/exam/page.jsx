"use client";

import { useState } from "react";
import Link from "next/link";

export default function ExamPage() {
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    { id: 1, question: "ما هو التعريف الأدق للذكاء الاصطناعي؟", options: ["نظام لتخزين البيانات", "محاكاة الآلة للقدرات الذهنية البشرية", "تطوير سرعة المعالجات"], correct: 1 },
    { id: 2, question: "أي من هذه القدرات يعتبر من سمات النظام الذكي؟", options: ["التفكير والتعلم", "الإبداع والتكيف", "كل ما سبق"], correct: 2 },
    { id: 3, question: "الهدف الرئيسي من الذكاء الاصطناعي هو...", options: ["إلغاء دور الإنسان", "مساعدة الإنسان وتعزيز قدراته", "السيطرة على الوظائف"], correct: 1 },
    { id: 4, question: "ما معنى 'التعلم الآلي' ببساطة؟", options: ["برمجة الآلة يدوياً لكل فعل", "قدرة النظام على التحسن من خلال البيانات", "حفظ النصوص فقط"], correct: 1 },
    { id: 5, question: "الذكاء الاصطناعي 'الضيق' (Narrow AI) هو الذي...", options: ["يتخصص في مهمة واحدة محددة", "يمتلك وعياً كاملاً", "يتفوق على البشر في كل شيء"], correct: 0 },
    { id: 6, question: "من أمثلة تطبيقات الذكاء الاصطناعي في حياتنا اليومية:", options: ["المساعدات الصوتية (سيري/أليكسا)", "السيارات ذاتية القيادة", "كل ما سبق"], correct: 2 },
    { id: 7, question: "تعتمد الروبوتات الذكية في عملها على...", options: ["المحركات الميكانيكية فقط", "الاستشعار والمعالجة الذكية للبيانات", "التوصيل الكهربائي البسيط"], correct: 1 },
    { id: 8, question: "أي من المجالات التالية يستفيد من الذكاء الاصطناعي؟", options: ["الطب والتشخيص", "التعليم وتخصيص الدروس", "جميع المجالات السابقة"], correct: 2 },
    { id: 9, question: "ما هو الذكاء الاصطناعي 'العام' (General AI)؟", options: ["ذكاء يماثل ذكاء الإنسان في كافة المهام", "ذكاء محدود بلعبة الشطرنج", "نظام لترجمة النصوص فقط"], correct: 0 },
    { id: 10, question: "الذكاء الاصطناعي 'الفائق' (Super AI) هو مفهوم يشير إلى...", options: ["أنظمة أضعف من البشر", "أنظمة تتجاوز الذكاء البشري بمراحل", "برامج الحسابات العادية"], correct: 1 },
    { id: 11, question: "تساعد خوارزميات الذكاء الاصطناعي في التجارة الإلكترونية على...", options: ["زيادة سعر المنتجات", "تقديم توصيات شراء مخصصة للمستخدم", "إيقاف عمليات الشحن"], correct: 1 },
    { id: 12, question: "يعتبر 'التعرف على الوجوه' تطبيقاً لـ...", options: ["الذكاء الاصطناعي في الأمن", "تكنولوجيا الشاشات", "سرعة الإنترنت"], correct: 0 },
    { id: 13, question: "هل يمكن للذكاء الاصطناعي اتخاذ قرارات بناءً على التنبؤ؟", options: ["نعم، من خلال تحليل البيانات التاريخية", "لا، هو ينفذ أوامر لحظية فقط", "فقط في حالة وجود إنسان معه"], correct: 0 },
    { id: 14, question: "ما المقصود بـ 'البيانات الضخمة' (Big Data) في الذكاء الاصطناعي؟", options: ["مساحة القرص الصلب", "الوقود الذي يغذي أنظمة الذكاء الاصطناعي للتعلم", "عدد مستخدمي الإنترنت"], correct: 1 },
    { id: 15, question: "من أخلاقيات استخدام الذكاء الاصطناعي...", options: ["الخصوصية والشفافية", "التحيز والتمييز", "إخفاء مصدر البيانات"], correct: 0 },
    { id: 16, question: "يستخدم الذكاء الاصطناعي في 'تحليل المشاعر' عن طريق...", options: ["قياس نبض القلب", "فهم نبرة النصوص والكلمات", "تغيير ألوان الشاشة"], correct: 1 },
    { id: 17, question: "أي من هذه الشركات تقود ابتكارات الذكاء الاصطناعي عالمياً؟", options: ["OpenAI وجوجل", "شركات المقاولات", "مصانع الورق"], correct: 0 },
    { id: 18, question: "يعتمد تدريب نماذج الذكاء الاصطناعي على...", options: ["تكرار الأخطاء فقط", "التغذية الراجعة (Feedback)", "إغلاق الجهاز"], correct: 1 },
    { id: 19, question: "ما فائدة الذكاء الاصطناعي في مجال البيئة؟", options: ["زيادة استهلاك الطاقة", "التنبؤ بالتغير المناخي وحماية الغابات", "لا يوجد له علاقة بالبيئة"], correct: 1 },
    { id: 20, question: "مستقبل الوظائف مع الذكاء الاصطناعي يتطلب من البشر...", options: ["ترك العمل للآلات", "تطوير مهاراتهم للتعامل مع التقنيات الجديدة", "تجاهل التطور التكنولوجي"], correct: 1 },
  ];

  const [answers, setAnswers] = useState(Array(questions.length).fill(null));

  const handleSelect = (qIndex, oIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = oIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    let correctCount = 0;
    answers.forEach((ans, index) => {
      if (ans === questions[index].correct) correctCount++;
    });
    setScore(correctCount * 2); // كل سؤال بدرجتين (20 * 2 = 40)
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-blue-700 mb-4">الاختبار الشامل</h1>
        <p className="text-gray-500 font-bold">20 سؤالاً | الدرجة النهائية: 40</p>
      </div>

      {!submitted ? (
        <div className="space-y-8">
          {questions.map((q, qIndex) => (
            <div key={q.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-hover hover:border-blue-200">
              <p className="text-xl font-bold mb-6 text-gray-800 leading-relaxed">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg ml-3 text-sm">{qIndex + 1}</span>
                {q.question}
              </p>
              <div className="grid gap-3">
                {q.options.map((option, oIndex) => (
                  <button
                    key={oIndex}
                    onClick={() => handleSelect(qIndex, oIndex)}
                    className={`text-right p-4 rounded-2xl border-2 transition-all font-medium ${
                      answers[qIndex] === oIndex
                        ? "border-blue-600 bg-blue-50 text-blue-700 shadow-inner"
                        : "border-gray-50 bg-gray-50 hover:bg-white hover:border-blue-100"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="sticky bottom-8 bg-white/80 backdrop-blur-md p-4 rounded-3xl border shadow-2xl flex justify-between items-center">
            <span className="text-gray-600 font-bold pr-4">تمت الإجابة على: {answers.filter(a => a !== null).length} / 20</span>
            <button
              onClick={handleSubmit}
              disabled={answers.includes(null)}
              className={`px-12 py-4 rounded-2xl text-white font-black text-xl transition-all ${
                answers.includes(null) ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-blue-200 shadow-lg"
              }`}
            >
              عرض النتيجة (40 درجة)
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center space-y-8 border-4 border-blue-50">
          <div className="text-8xl">{score >= 30 ? "👑" : score >= 20 ? "👏" : "📖"}</div>
          <h2 className="text-4xl font-black text-gray-900">درجتك هي: {score} من 40</h2>
          <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden">
             <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${(score/40)*100}%` }}></div>
          </div>
          <p className="text-2xl text-gray-600 font-medium leading-relaxed">
            {score === 40 ? "أداء عبقري! لقد أتقنت جميع مفاهيم الذكاء الاصطناعي." : 
             score >= 30 ? "ممتاز جداً! لديك معرفة قوية جداً بالمحتوى." : 
             "بداية جيدة، حاول مراجعة المحتوى التعليمي لتحسين نتيجتك."}
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => { setSubmitted(false); setAnswers(Array(questions.length).fill(null)); }} className="px-10 py-4 bg-gray-100 text-gray-700 font-bold rounded-2xl hover:bg-gray-200">إعادة المحاولة</button>
            <Link href="/" className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg">العودة للرئيسية</Link>
          </div>
        </div>
      )}
    </div>
  );
}