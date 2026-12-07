import React, { useEffect } from 'react';
import { ArrowRight, ShieldCheck, FileText } from 'lucide-react';

export type LegalPageType = 'privacy' | 'terms';

// عدّل هذه القيم لتطابق بيانات منشأتك الرسمية
const SITE_NAME = 'APEX GEO';
const CONTACT_EMAIL = 'support@example.com'; // TODO: ضع البريد الرسمي للدعم
const LAST_UPDATED = '7 ديسمبر 2026';

interface Section {
  title: string;
  paragraphs?: string[];
  items?: string[];
  paragraphsAfter?: string[];
}

const privacySections: Section[] = [
  {
    title: 'مقدمة',
    paragraphs: [
      `توضح هذه السياسة كيف تجمع منصة ${SITE_NAME} ("المنصة" أو "نحن") البيانات الشخصية وتستخدمها وتحميها عند استخدامك لموقعنا وخدماتنا. نلتزم بنظام حماية البيانات الشخصية في المملكة العربية السعودية ولوائحه التنفيذية.`,
      'باستخدامك للمنصة فإنك تقر بأنك قرأت هذه السياسة وفهمت مضمونها.',
    ],
  },
  {
    title: 'البيانات التي نجمعها',
    items: [
      'بيانات الحساب والتواصل: مثل الاسم والبريد الإلكتروني ورقم الجوال عند الاشتراك أو التواصل معنا.',
      'بيانات الربط بالمتاجر: رموز الوصول (API Tokens) لمنصات مثل سلة وزد وشوبيفاي، التي تزودنا بها لقراءة محتوى متجرك وتحديثه بعد موافقتك.',
      'المحتوى الذي تعالجه المنصة: نصوص المنتجات والصفحات والطلبات التي ترسلها للتحليل والتحسين.',
      'بيانات الدفع: تتم معالجة بيانات البطاقات عبر مزوّد دفع معتمد، ولا نخزن أرقام البطاقات كاملة على خوادمنا.',
      'بيانات تقنية: مثل عنوان IP ونوع المتصفح والجهاز وسجلات الاستخدام، لأغراض الأمان وتحسين الأداء.',
    ],
  },
  {
    title: 'كيف نستخدم بياناتك',
    items: [
      'تقديم خدمات تحليل المحتوى وتوليد السكيما وتحسينه لمحركات البحث التوليدية.',
      'نشر التعديلات المعتمدة على متجرك عند طلبك ذلك صراحة.',
      'إدارة اشتراكك ومعالجة المدفوعات وإصدار الفواتير.',
      'التواصل معك بخصوص الدعم الفني والتحديثات المهمة للخدمة.',
      'حماية المنصة من الاحتيال وسوء الاستخدام والالتزام بالمتطلبات النظامية.',
      'تحسين جودة الخدمة وتطوير مزايا جديدة باستخدام بيانات مجمّعة لا تحدد هويتك.',
    ],
  },
  {
    title: 'المعالجة بالذكاء الاصطناعي',
    paragraphs: [
      'تعتمد المنصة على نماذج ذكاء اصطناعي من Google (Gemini) لتحليل المحتوى وإنتاج المقترحات. يُرسل إلى هذه النماذج فقط المحتوى اللازم لتنفيذ طلبك، ولا نستخدم بيانات متجرك لأغراض إعلانية.',
      'قد تتم معالجة بعض البيانات لدى مزوّدي الخدمة على خوادم خارج المملكة العربية السعودية، وفق الضوابط النظامية لنقل البيانات.',
      'المخرجات الناتجة مقترحات آلية، وننصحك بمراجعتها قبل اعتمادها ونشرها.',
    ],
  },
  {
    title: 'مشاركة البيانات',
    paragraphs: ['لا نبيع بياناتك الشخصية. قد نشاركها في الحالات التالية فقط:'],
    items: [
      'مزوّدو الخدمات الذين يساعدوننا في تشغيل المنصة (الاستضافة، الدفع، نماذج الذكاء الاصطناعي)، وفق التزامات تعاقدية بحماية البيانات.',
      'منصات التجارة الإلكترونية التي تربط متجرك بها، وذلك لتنفيذ ما تطلبه.',
      'الجهات الحكومية المختصة عند وجود طلب نظامي ملزم.',
      'بموافقتك الصريحة في أي حالة أخرى.',
    ],
  },
  {
    title: 'ملفات تعريف الارتباط (Cookies)',
    paragraphs: [
      'نستخدم ملفات تعريف الارتباط والتقنيات المشابهة لتشغيل المنصة وحفظ تفضيلاتك وقياس الأداء. يمكنك التحكم بها أو حذفها من إعدادات متصفحك، مع العلم أن تعطيلها قد يؤثر على بعض الوظائف.',
    ],
  },
  {
    title: 'حفظ البيانات وأمنها',
    paragraphs: [
      'نحتفظ بالبيانات طوال مدة استخدامك للخدمة أو المدة التي تتطلبها الأنظمة، ثم نحذفها أو نجعلها مجهولة الهوية.',
      'نطبق إجراءات تقنية وتنظيمية مناسبة، منها تشفير الاتصال وتقييد صلاحيات الوصول. ومع ذلك لا يمكن ضمان أمان أي نقل عبر الإنترنت بشكل مطلق.',
      'يمكنك إلغاء رموز الوصول الخاصة بمتجرك في أي وقت من لوحة تحكم منصة متجرك.',
    ],
  },
  {
    title: 'حقوقك',
    paragraphs: ['وفقاً للأنظمة المعمول بها، يحق لك:'],
    items: [
      'العلم بكيفية جمع بياناتك ومعالجتها.',
      'الوصول إلى بياناتك والحصول على نسخة منها.',
      'تصحيح البيانات غير الدقيقة أو استكمالها.',
      'طلب حذف بياناتك متى انتفت الحاجة إليها، ما لم يوجد التزام نظامي بالاحتفاظ بها.',
      'سحب موافقتك على المعالجة في أي وقت.',
    ],
    paragraphsAfter: [`لممارسة أي من هذه الحقوق، راسلنا على ${CONTACT_EMAIL}.`],
  },
  {
    title: 'خصوصية الأطفال',
    paragraphs: ['المنصة موجهة للأعمال، ولا نجمع عن قصد بيانات من هم دون 18 عاماً.'],
  },
  {
    title: 'التعديلات على السياسة',
    paragraphs: [
      'قد نحدّث هذه السياسة من وقت لآخر، وسننشر النسخة المحدثة على هذه الصفحة مع تعديل تاريخ آخر تحديث. استمرارك في استخدام المنصة بعد التحديث يعني موافقتك عليه.',
    ],
  },
];

const termsSections: Section[] = [
  {
    title: 'القبول بالشروط',
    paragraphs: [
      `تنظم هذه الشروط استخدامك لمنصة ${SITE_NAME} وخدماتها. بإنشاء حساب أو شراء باقة أو استخدام المنصة، فإنك توافق على هذه الشروط وعلى سياسة الخصوصية. إن لم توافق عليها فيرجى عدم استخدام المنصة.`,
    ],
  },
  {
    title: 'وصف الخدمة',
    paragraphs: [
      'تقدم المنصة أدوات لتحليل محتوى المواقع والمتاجر الإلكترونية وتحسينه لمحركات البحث التقليدية والتوليدية (GEO)، تشمل توليد بيانات منظمة (Schema JSON-LD) واقتراح تحسينات للنصوص، مع إمكانية النشر المباشر على المتاجر المرتبطة بعد موافقتك.',
    ],
  },
  {
    title: 'الحساب والأهلية',
    items: [
      'يجب أن يكون عمرك 18 عاماً فأكثر، أو أن تمثل منشأة مخولاً بالتصرف نيابة عنها.',
      'تلتزم بتقديم معلومات صحيحة وتحديثها عند الحاجة.',
      'أنت مسؤول عن سرية بيانات الدخول ورموز الربط، وعن جميع الأنشطة التي تتم من خلال حسابك.',
    ],
  },
  {
    title: 'الباقات والدفع',
    items: [
      'تُعرض الأسعار بالريال السعودي، وتشمل ضريبة القيمة المضافة ما لم يُذكر خلاف ذلك.',
      'باقة "مدى الحياة" تُدفع مرة واحدة، وتعني الوصول إلى الخدمة طوال فترة تشغيل المنصة وفق المزايا المعلنة وقت الشراء، مع مراعاة حدود الاستخدام العادل.',
      'تتم المدفوعات عبر مزوّد دفع معتمد، وتخضع أيضاً لشروطه.',
    ],
  },
  {
    title: 'سياسة الاسترداد',
    paragraphs: [
      `يمكنك طلب استرداد المبلغ خلال 7 أيام من تاريخ الشراء إذا لم تستخدم الخدمة لإجراء أي تحليل، وذلك بمراسلتنا على ${CONTACT_EMAIL}. لا يحق الاسترداد بعد استخدام الخدمة إلا إذا تعذر تقديمها بسبب خلل من جانبنا لم نتمكن من إصلاحه خلال مدة معقولة.`,
    ],
  },
  {
    title: 'مسؤولياتك',
    items: [
      'صحة المعلومات والأسعار والمحتوى الخاص بنشاطك الذي تُدخله في المنصة.',
      'منح صلاحيات الربط اللازمة لمتجرك وإلغاؤها عند عدم الحاجة إليها.',
      'التزام المحتوى الذي تنشره على متجرك بسياسات منصة متجرك والأنظمة المعمول بها.',
    ],
  },
  {
    title: 'الاستخدام المقبول',
    paragraphs: ['يُحظر عليك:'],
    items: [
      'استخدام المنصة لأي غرض مخالف للأنظمة أو لإنتاج محتوى مضلل أو مسيء أو منتهك لحقوق الغير.',
      'محاولة اختراق المنصة أو تعطيلها أو الوصول غير المصرح به إلى أنظمتها.',
      'إعادة بيع الخدمة أو مشاركة حسابك مع أطراف أخرى دون موافقة كتابية منا.',
      'استخراج البيانات أو استخدام أدوات آلية بطريقة تتجاوز الاستخدام العادي.',
      'تحليل مواقع أو متاجر لا تملكها أو لا تملك صلاحية إدارتها.',
    ],
  },
  {
    title: 'المحتوى والملكية الفكرية',
    items: [
      'تحتفظ بملكية المحتوى الذي ترفعه أو تربطه بالمنصة، وتمنحنا ترخيصاً محدوداً لمعالجته بالقدر اللازم لتقديم الخدمة.',
      'المخرجات التي تولدها المنصة لصالحك يحق لك استخدامها في أعمالك.',
      'تبقى المنصة وشعارها وتصميمها وبرمجياتها ملكاً لنا، ولا يجوز نسخها أو استغلالها دون إذن.',
    ],
  },
  {
    title: 'إخلاء المسؤولية',
    paragraphs: [
      'تعتمد نتائج الظهور في محركات البحث ومنصات الذكاء الاصطناعي على عوامل خارجة عن سيطرتنا، لذلك لا نضمن تحقيق ترتيب أو زيارات أو مبيعات محددة.',
      'تُقدَّم المخرجات المولدة آلياً "كما هي"، وأنت مسؤول عن مراجعتها والتأكد من دقتها قبل نشرها.',
    ],
  },
  {
    title: 'حدود المسؤولية',
    paragraphs: [
      'إلى الحد الذي تسمح به الأنظمة، لا نتحمل المسؤولية عن أي أضرار غير مباشرة أو تبعية أو خسارة أرباح أو بيانات ناتجة عن استخدام المنصة. ولا تتجاوز مسؤوليتنا الإجمالية في جميع الأحوال المبلغ الذي دفعته لنا مقابل الخدمة.',
    ],
  },
  {
    title: 'الخدمات الخارجية',
    paragraphs: [
      'تتكامل المنصة مع خدمات أطراف ثالثة مثل منصات المتاجر ومزوّدي الدفع والذكاء الاصطناعي. لا نتحمل مسؤولية توقف هذه الخدمات أو تغيير واجهاتها أو شروطها.',
    ],
  },
  {
    title: 'إيقاف الحساب وإنهاؤه',
    paragraphs: [
      'يحق لنا تعليق حسابك أو إنهاؤه عند مخالفة هذه الشروط. ويمكنك التوقف عن استخدام الخدمة وطلب حذف حسابك في أي وقت.',
    ],
  },
  {
    title: 'تعديل الشروط',
    paragraphs: [
      'قد نعدل هذه الشروط عند الحاجة، وننشر النسخة المحدثة على هذه الصفحة. استمرارك في الاستخدام بعد التعديل يعني قبولك له.',
    ],
  },
  {
    title: 'القانون الواجب التطبيق',
    paragraphs: [
      'تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص المحاكم المختصة في المملكة بالنظر في أي نزاع ينشأ عنها، مع السعي أولاً لحله ودياً.',
    ],
  },
];

const pages = {
  privacy: { title: 'سياسة الخصوصية', icon: ShieldCheck, sections: privacySections },
  terms: { title: 'الشروط والأحكام', icon: FileText, sections: termsSections },
};

interface LegalPageProps {
  type: LegalPageType;
  onBack: () => void;
  onNavigate: (type: LegalPageType) => void;
}

export default function LegalPage({ type, onBack, onNavigate }: LegalPageProps) {
  const page = pages[type];
  const Icon = page.icon;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${page.title} | ${SITE_NAME}`;
  }, [type, page.title]);

  return (
    <div dir="rtl" className="min-h-screen bg-[#080808] text-[#e0e0e0] font-sans selection:bg-emerald-500/30 flex flex-col items-center">
      <header className="w-full h-16 border-b border-zinc-800 bg-[#0c0c0c] flex items-center justify-between px-6 sm:px-8 sticky top-0 z-40">
        <button onClick={onBack} className="font-sans text-xl sm:text-2xl font-black tracking-tighter text-emerald-400 cursor-pointer">
          APEX GEO
        </button>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80 px-4 py-2 font-bold text-xs text-zinc-300 hover:text-white transition-all cursor-pointer"
        >
          <ArrowRight className="h-3 w-3" />
          <span>العودة للرئيسية</span>
        </button>
      </header>

      <main className="w-full max-w-3xl px-6 sm:px-8 py-16">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-10 w-10 bg-emerald-500/10 rounded flex items-center justify-center">
            <Icon className="h-5 w-5 text-emerald-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{page.title}</h1>
        </div>
        <p className="text-xs text-zinc-500 mb-12">آخر تحديث: {LAST_UPDATED}</p>

        <div className="space-y-10">
          {page.sections.map((section, i) => (
            <section key={section.title}>
              <h2 className="text-lg font-bold text-white mb-3">
                <span className="text-emerald-400 me-2">{i + 1}.</span>
                {section.title}
              </h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="text-sm text-zinc-400 leading-loose mb-3">{p}</p>
              ))}
              {section.items && (
                <ul className="list-disc ps-5 space-y-2 marker:text-emerald-500">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm text-zinc-400 leading-loose">{item}</li>
                  ))}
                </ul>
              )}
              {section.paragraphsAfter?.map((p) => (
                <p key={p} className="text-sm text-zinc-400 leading-loose mt-3">{p}</p>
              ))}
            </section>
          ))}

          <section className="border-t border-zinc-800 pt-10">
            <h2 className="text-lg font-bold text-white mb-3">تواصل معنا</h2>
            <p className="text-sm text-zinc-400 leading-loose">
              لأي استفسار حول {type === 'privacy' ? 'هذه السياسة أو بياناتك' : 'هذه الشروط'}، راسلنا على{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-emerald-400 hover:underline">{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </div>
      </main>

      <LegalFooter onNavigate={onNavigate} />
    </div>
  );
}

export function LegalFooter({ onNavigate }: { onNavigate: (type: LegalPageType) => void }) {
  return (
    <footer className="w-full border-t border-zinc-800 bg-[#0c0c0c] mt-auto">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-6 flex flex-col gap-6 text-xs text-zinc-500">
        <nav className="flex flex-col items-start gap-3">
          <a href="#/privacy" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }} className="hover:text-emerald-400 transition-colors">سياسة الخصوصية</a>
          <a href="#/terms" onClick={(e) => { e.preventDefault(); onNavigate('terms'); }} className="hover:text-emerald-400 transition-colors">الشروط والأحكام</a>
        </nav>
        <p className="text-center border-t border-zinc-800 pt-5">© {new Date().getFullYear()} {SITE_NAME}. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
