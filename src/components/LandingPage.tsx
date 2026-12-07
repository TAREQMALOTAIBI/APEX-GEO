import React from 'react';
import { Sparkles, Database, ArrowLeft, Bot, Zap } from 'lucide-react';
import PricingSection from './PricingSection';
import FAQSection from './FAQSection';
import { LegalFooter, LegalPageType } from './LegalPage';

interface LandingPageProps {
  onEnter: () => void;
  onOpenLegal: (type: LegalPageType) => void;
  currentPlan: string;
  onPlanActivated: (planName: string) => void;
}

export default function LandingPage({ onEnter, onOpenLegal, currentPlan, onPlanActivated }: LandingPageProps) {
  const scrollToPricing = () => {
    const el = document.getElementById('pricing-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#080808] text-[#e0e0e0] font-sans selection:bg-emerald-500/30 flex flex-col items-center overflow-x-hidden">
      {/* Header */}
      <header className="w-full h-16 border-b border-zinc-800 bg-[#0c0c0c] flex items-center justify-between px-6 sm:px-8 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
        <div className="flex items-center gap-4">
          <span className="font-sans text-xl sm:text-2xl font-black tracking-tighter text-emerald-400">APEX GEO</span>
        </div>
        
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-zinc-400">
          <a href="#" className="hover:text-white transition-colors cursor-pointer">الرئيسية</a>
          <a href="#features-section" className="hover:text-white transition-colors cursor-pointer">المميزات</a>
          <button onClick={scrollToPricing} className="hover:text-emerald-400 transition-colors cursor-pointer bg-none border-none">الاشتراك مدى الحياة</button>
          <button onClick={() => document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer bg-none border-none">الأسئلة الشائعة</button>
          <a href="#/privacy" onClick={(e) => { e.preventDefault(); onOpenLegal('privacy'); }} className="hover:text-white transition-colors cursor-pointer">سياسة الخصوصية</a>
          <a href="#/terms" onClick={(e) => { e.preventDefault(); onOpenLegal('terms'); }} className="hover:text-white transition-colors cursor-pointer">الشروط والأحكام</a>
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={onEnter} 
            className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80 px-4 py-2 font-bold text-xs text-zinc-300 hover:text-white transition-all cursor-pointer"
          >
            <span>دخول المنصة</span>
            <ArrowLeft className="h-3 w-3" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <main id="features-section" className="w-full max-w-5xl px-8 flex flex-col justify-center items-center text-center pt-20 pb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 tracking-tight opacity-0 animate-[fadeIn_1s_0.2s_ease_forwards]">
          المحرك النهائي للسيطرة على <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-teal-600">محركات البحث التوليدية (LLMs)</span>
        </h1>
        
        <p className="text-zinc-400 text-lg mb-10 max-w-2xl leading-relaxed opacity-0 animate-[fadeIn_1s_0.4s_ease_forwards]">
          منصة مخصصة لقطاع الأعمال B2B والمتاجر الإلكترونية للارتقاء بالمحتوى ليتوافق مع خوارزميات الذكاء الاصطناعي السحابية. اربط متجرك وانطلق نحو صدارة النتائج.
        </p>

        <div className="flex max-sm:flex-col gap-4 items-center opacity-0 animate-[fadeIn_1s_0.6s_ease_forwards] mb-16">
          <button onClick={onEnter} className="group relative w-full sm:w-auto flex items-center justify-center gap-3 overflow-hidden rounded bg-emerald-500 px-8 py-4 font-bold tracking-widest text-xs text-black transition-all hover:bg-emerald-400 cursor-pointer">
            <span>بدء التحسين الآن</span>
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 text-start w-full border-t border-zinc-800 pt-16 opacity-0 animate-[fadeIn_1s_0.8s_ease_forwards]">
          <div className="p-6 rounded border border-zinc-800 bg-[#0a0a0a] hover:border-emerald-500/30 transition-colors">
            <div className="h-10 w-10 bg-emerald-500/10 rounded flex items-center justify-center mb-4">
              <Database className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">توليد سكيما JSON-LD</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">أكواد دقيقة ومهيكلة لتغذية روبوتات الذكاء الاصطناعي بالبيانات الصحيحة للمنتجات والمقالات.</p>
          </div>
          <div className="p-6 rounded border border-zinc-800 bg-[#0a0a0a] hover:border-emerald-500/30 transition-colors">
            <div className="h-10 w-10 bg-emerald-500/10 rounded flex items-center justify-center mb-4">
              <Zap className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">تكامل مباشر (API)</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">اربط متجرك على منصات سلة أو زد أو شوبيفاي بنقرة واحدة لتحديث المحتوى مباشرة بخطوة اعتماد.</p>
          </div>
          <div className="p-6 rounded border border-zinc-800 bg-[#0a0a0a] hover:border-emerald-500/30 transition-colors">
            <div className="h-10 w-10 bg-emerald-500/10 rounded flex items-center justify-center mb-4">
              <Bot className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="text-sm font-bold text-white mb-2">هيكلة الإجابات المباشرة</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">تحويل المحتوى التقليدي إلى نصوص GEO متوافقة لضمان الاقتباس والإشارة إلى علامتك بقناعة الخوارزمية.</p>
          </div>
        </div>
      </main>

      {/* Pricing Section Component */}
      <PricingSection currentPlan={currentPlan} onPlanActivated={onPlanActivated} />

      <FAQSection />

      <LegalFooter onNavigate={onOpenLegal} />
    </div>
  );
}
