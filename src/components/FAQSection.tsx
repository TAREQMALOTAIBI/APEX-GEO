import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'ما هو تحسين محركات البحث التوليدية (GEO)؟',
    a: 'هو تهيئة محتوى موقعك أو متجرك ليفهمه ويقتبس منه الذكاء الاصطناعي مثل ChatGPT وGemini وإجابات جوجل الذكية، بحيث تظهر علامتك التجارية مصدراً موثوقاً في الإجابات، لا في نتائج البحث التقليدية فقط.',
  },
  {
    q: 'ما الفرق بين GEO والسيو التقليدي (SEO)؟',
    a: 'السيو التقليدي يركز على ترتيب صفحاتك في نتائج جوجل، أما GEO فيركز على أن تُذكر علامتك داخل الإجابات التي تولدها نماذج الذكاء الاصطناعي. المنصة تعمل على الجانبين: تحسين النصوص للزوار، وتوليد بيانات منظمة (Schema) تقرؤها محركات البحث والذكاء الاصطناعي.',
  },
  {
    q: 'ما المنصات التي يمكنني ربطها؟',
    a: 'يمكنك ربط متاجر سلة وزد وشوبيفاي ومواقع ووردبريس عبر رمز الوصول (API Token) الخاص بمتجرك، ثم تحليل المحتوى ونشر التحسينات مباشرة بعد اعتمادك لها.',
  },
  {
    q: 'هل تُنشر التعديلات على متجري تلقائياً؟',
    a: 'لا. تعرض المنصة المحتوى الأصلي والمحتوى المحسّن جنباً إلى جنب، ويمكنك تعديله يدوياً، ولا يُنشر أي شيء على متجرك إلا بعد ضغطك على زر الاعتماد.',
  },
  {
    q: 'هل الاشتراك شهري أم دفعة واحدة؟',
    a: 'دفعة واحدة فقط بقيمة 89 ر.س تمنحك وصولاً مدى الحياة لجميع أدوات المنصة وتحديثاتها المستقبلية، بدون أي رسوم شهرية أو تجديد.',
  },
  {
    q: 'هل يمكنني استرداد المبلغ؟',
    a: 'نعم، يمكنك طلب الاسترداد خلال 7 أيام من الشراء إذا لم تستخدم الخدمة لإجراء أي تحليل. التفاصيل الكاملة في صفحة الشروط والأحكام.',
  },
  {
    q: 'هل بيانات متجري آمنة؟',
    a: 'نستخدم رموز الوصول فقط لتنفيذ ما تطلبه، ولا نبيع بياناتك ولا نستخدمها لأغراض إعلانية، ويمكنك إلغاء صلاحية الربط في أي وقت من لوحة تحكم متجرك. راجع سياسة الخصوصية للتفاصيل.',
  },
  {
    q: 'هل تضمنون ظهوري في نتائج الذكاء الاصطناعي؟',
    a: 'لا يمكن لأي جهة ضمان ذلك لأن الخوارزميات خارج سيطرة أي طرف، لكن المنصة تطبق أفضل الممارسات المعروفة لرفع فرص اقتباس محتواك والإشارة إلى علامتك.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq-section" className="w-full max-w-3xl px-6 sm:px-8 py-20 scroll-mt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="text-center mb-12">
        <div className="inline-flex h-10 w-10 bg-emerald-500/10 rounded items-center justify-center mb-4">
          <HelpCircle className="h-5 w-5 text-emerald-400" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">الأسئلة الشائعة</h2>
        <p className="text-sm text-zinc-500">كل ما تحتاج معرفته قبل البدء مع APEX GEO</p>
      </div>

      <div className="space-y-3">
        {faqs.map(({ q, a }, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={q}
              className={`rounded-lg border bg-[#0a0a0a] transition-colors ${isOpen ? 'border-emerald-500/40' : 'border-zinc-800 hover:border-zinc-700'}`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer"
              >
                <span className={`text-sm font-bold ${isOpen ? 'text-emerald-400' : 'text-white'}`}>{q}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} />
              </button>
              {isOpen && (
                <p id={`faq-answer-${i}`} className="px-5 pb-5 text-sm text-zinc-400 leading-loose">{a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
