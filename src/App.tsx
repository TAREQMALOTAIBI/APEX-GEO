import React, { useState, useEffect } from 'react';
import { Network, Activity, Loader2, Sparkles, Binary, ChevronLeft, Send, Database, CheckCircle, ArrowRight, Monitor, Code, Edit2, X, Check, Search } from 'lucide-react';
import Markdown from 'react-markdown';
import { cn } from './lib/utils';
import LandingPage from './components/LandingPage';
import LegalPage, { LegalFooter, LegalPageType } from './components/LegalPage';

const getLegalPageFromHash = (): LegalPageType | null => {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return hash === 'privacy' || hash === 'terms' ? hash : null;
};

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'app'>('landing');
  const [legalPage, setLegalPage] = useState<LegalPageType | null>(getLegalPageFromHash);

  useEffect(() => {
    const onHashChange = () => setLegalPage(getLegalPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openLegalPage = (type: LegalPageType) => {
    window.location.hash = `/${type}`;
  };

  const closeLegalPage = () => {
    history.pushState(null, '', window.location.pathname + window.location.search);
    setLegalPage(null);
    setCurrentView('landing');
  };
  const [currentPlan, setCurrentPlan] = useState('بدون اشتراك نشط');
  const [prompt, setPrompt] = useState('');
  const [isComprehensiveAudit, setIsComprehensiveAudit] = useState(false);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done' | 'error'>('idle');
  const [result, setResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Connection Workflow State
  const [platform, setPlatform] = useState('salla');
  const [platformToken, setPlatformToken] = useState('');

  // Result Tracks
  const [diagnostics, setDiagnostics] = useState('');
  const [frontendData, setFrontendData] = useState({ original: '', optimized: '' });
  const [backendData, setBackendData] = useState({ original: '', optimized: '' });
  
  // UI Tabs Track
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend'>('frontend');
  const [isEditingFrontend, setIsEditingFrontend] = useState(false);

  // Publish state
  const [publishStatus, setPublishStatus] = useState<'idle' | 'publishing' | 'done' | 'error'>('idle');
  const [publishMsg, setPublishMsg] = useState('');

  const handleAnalyze = async (e?: React.MouseEvent, overrideComprehensive?: boolean) => {
    const isAudit = overrideComprehensive !== undefined ? overrideComprehensive : isComprehensiveAudit;
    if ((!prompt.trim() && !isAudit) || status === 'analyzing') return;

    if (currentPlan === 'بدون اشتراك نشط') {
      setErrorMsg('فضلاً، يرجى تفعيل باقة مدى الحياة (89 ر.س) لتتمكن من تشغيل تحليلات محرك GEO.');
      setStatus('error');
      return;
    }

    setStatus('analyzing');
    setResult(null);
    setErrorMsg(null);
    setPublishStatus('idle');
    setPublishMsg('');
    setIsEditingFrontend(false);

    try {
      const response = await fetch('/api/geo/analyze-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          platform,
          tokens: { 
            sallaToken: platformToken, 
            shopifyAccessToken: platformToken, 
            zidAuthToken: platformToken, 
            zidManagerToken: platformToken 
          },
          prompt,
          isComprehensiveAudit: isAudit
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Optimization pipeline failed');
      }

      const data = await response.json();
      
      setDiagnostics(data.diagnostics || "تم التحليل بنجاح.");
      setFrontendData(data.frontend || { original: '', optimized: '' });
      setBackendData(data.backend || { original: '', optimized: '' });
      setResult("success");
      setStatus('done');
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  };

  const handleApprove = async () => {
    if (!platformToken) return;
    setPublishStatus('publishing');
    setPublishMsg('');

    try {
      let schemaObj = {};
      try {
         schemaObj = backendData.optimized ? JSON.parse(backendData.optimized) : {};
      } catch(e) {
         throw new Error("تنسيق Schema غير صالح (يجب أن يكون JSON صالحاً)");
      }
      
      const response = await fetch('/api/geo/apply-update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          platform,
          platformToken,
          approvedDescription: frontendData.optimized,
          approvedSchema: schemaObj
        })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'حدث خطأ أثناء التحديث');
      
      setPublishStatus('done');
      setPublishMsg(data.message || 'تم تحديث المتجر بنجاح');
    } catch (err: any) {
      setPublishStatus('error');
      setPublishMsg(err.message);
    }
  };

  if (legalPage) {
    return <LegalPage type={legalPage} onBack={closeLegalPage} onNavigate={openLegalPage} />;
  }

  if (currentView === 'landing') {
    return (
      <LandingPage
        onEnter={() => setCurrentView('app')}
        onOpenLegal={openLegalPage}
        currentPlan={currentPlan}
        onPlanActivated={(planName) => setCurrentPlan(planName)}
      />
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#070707] text-[#e2e8f0] font-sans selection:bg-emerald-500/30 flex flex-col">
      
      {/* Dynamic Header */}
      <header className="h-16 shrink-0 border-b border-zinc-800 bg-[#0b0b0b]/90 backdrop-blur-md sticky top-0 z-50 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('landing')}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 hover:bg-zinc-800/80 text-zinc-400 hover:text-white transition-all group"
              title="العودة للحساب الأساسي"
            >
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="font-sans text-xl font-black tracking-tighter text-emerald-400">APEX GEO</span>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-emerald-400 tracking-wider font-semibold">مركز العمليات</span>
              <span className="font-sans text-xs sm:text-sm font-bold text-zinc-200">صانع المحتوى الجيو-استراتيجي (GEO Engine)</span>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Active Subscription Badge */}
            <div 
              onClick={() => setCurrentView('landing')}
              className="flex flex-col items-end justify-center bg-zinc-950/80 border border-zinc-800 hover:border-emerald-500/50 px-3 py-1 rounded-lg cursor-pointer transition-all hover:bg-zinc-900 group"
              title="تغيير أو ترقية الباقة"
            >
              <span className="text-[8px] uppercase tracking-wider text-zinc-500 font-bold font-mono group-hover:text-emerald-400 transition-colors">باقة الحساب</span>
              <span className="text-[10px] sm:text-xs text-emerald-400 font-extrabold">{currentPlan}</span>
            </div>

            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] text-emerald-500/80 font-mono">حالة الواجهة: متصل</span>
            </div>
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]"></div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex flex-col min-h-0">
        {currentPlan === 'بدون اشتراك نشط' && (
          <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center gap-3">
              <span className="text-lg">⚠️</span>
              <div className="text-right">
                <h4 className="text-xs sm:text-sm font-bold text-amber-400">تنبيه: لا يوجد لديك اشتراك نشط حالياً</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">يرجى الذهاب لجدول الأسعار لتفعيل باقة مدى الحياة (89 ر.س) لتتمكن من تشغيل تحليلات محرك GEO.</p>
              </div>
            </div>
            <button 
              onClick={() => setCurrentView('landing')}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-md"
            >
              فعّل باقة مدى الحياة الآن
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 min-h-0">
          
          {/* Left Column (Input & Controls) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2 scrollbar-none">
            
            {/* Form Step 1: Integration details */}
            <section className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-5 sm:p-6 shadow-xl flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-xs">1</div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400">إعدادات الربط والمنصة</h2>
                </div>
                <span className="font-mono text-[9px] uppercase text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">API SYNC</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 mb-1.5 uppercase">المنصة المدعومة</label>
                  <select 
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full rounded-lg bg-[#050505] border border-zinc-700 hover:border-zinc-500 p-2.5 font-mono text-xs text-zinc-200 outline-none transition-all cursor-pointer focus:border-emerald-500/60"
                  >
                    <option value="salla">سلة (Salla)</option>
                    <option value="zid">زد (Zid)</option>
                    <option value="shopify">شوبيفاي (Shopify)</option>
                    <option value="wordpress">ووردبريس (WordPress)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 mb-1.5 uppercase">رمز المصادقة (TOKEN)</label>
                  <input
                    type="password"
                    value={platformToken}
                    onChange={(e) => setPlatformToken(e.target.value)}
                    className="w-full rounded-lg bg-[#050505] border border-zinc-700 hover:border-zinc-500 p-2.5 font-mono text-xs text-zinc-200 outline-none transition-all focus:border-emerald-500/60"
                    placeholder="Bearer token..."
                    dir="ltr"
                  />
                </div>
              </div>
            </section>

            {/* Form Step 2: Directives */}
            <section className="bg-[#0c0c0c] border border-zinc-800 rounded-xl p-5 sm:p-6 shadow-xl relative overflow-hidden flex-1 flex flex-col min-h-[340px] sm:min-h-[400px]">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-emerald-500/40"></div>
              
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-xs">2</div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400">توجيهات محرك (GEO)</h2>
                </div>
                <Sparkles className="h-4 w-4 text-emerald-400/60 animate-pulse" />
              </div>
              
              <div className="flex-1 flex flex-col gap-3">
                <label className="block text-[10px] font-bold text-zinc-400 uppercase">ما الذي ترغب في تحسينه في المتجر كاملاً؟</label>

                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full flex-1 min-h-[180px] sm:min-h-[220px] lg:min-h-[240px] rounded-lg bg-[#050505] border border-zinc-700 hover:border-zinc-500 p-4 font-sans text-xs sm:text-sm text-zinc-100 placeholder-zinc-600 focus:border-emerald-500/60 outline-none transition-all resize-none leading-relaxed"
                  placeholder=""
                />
              </div>
            </section>

            {/* Action Buttons & Status */}
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={(e) => {
                  setIsComprehensiveAudit(true);
                  handleAnalyze(e, true);
                }}
                disabled={status === 'analyzing'}
                className="group relative flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-4 font-bold text-xs sm:text-sm text-black transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] shrink-0"
              >
                {status === 'analyzing' && isComprehensiveAudit ? (
                   <Loader2 className="h-5 w-5 animate-spin text-black" />
                ) : (
                   <Search className="h-5 w-5 text-black" />
                )}
                <span>فحص شامل للموقع</span>
              </button>

              <button
                id="analyze-button"
                onClick={(e) => {
                  setIsComprehensiveAudit(false);
                  handleAnalyze(e, false);
                }}
                disabled={!prompt.trim() || status === 'analyzing'}
                className="group relative flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-4 font-bold text-xs sm:text-sm text-black transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] shrink-0"
              >
                {status === 'analyzing' && !isComprehensiveAudit ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>جاري فحص الواجهات وتحسينها...</span>
                  </>
                ) : (
                  <>
                    <Binary className="h-5 w-5" />
                    <span>إرسال</span>
                    <ChevronLeft className="absolute left-6 h-5 w-5 opacity-0 transition-all group-hover:left-4 group-hover:opacity-100" />
                  </>
                )}
              </button>

              {status === 'error' && errorMsg && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 font-mono text-xs text-red-400">
                  فشل التحليل: {errorMsg}
                </div>
              )}
            </div>
            
          </div>

          {/* Right Column (Structured Output) */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            
            <div className="flex items-center justify-between shrink-0">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">المخرجات المهيكلة والتقارير</h2>
              <span className="font-mono text-[10px] uppercase text-zinc-500">Live Workspace</span>
            </div>

            <div 
              id="output-container"
              className={cn(
                "rounded-xl border border-zinc-800 bg-[#0c0c0c] p-5 sm:p-6 flex flex-col min-h-[380px] sm:min-h-[450px] lg:h-full transition-all duration-500",
                status === 'idle' ? "flex items-center justify-center opacity-70" : "opacity-100",
                status === 'analyzing' ? "animate-pulse border-emerald-500/20" : ""
              )}
            >
              
              {/* Idle State */}
              {status === 'idle' && (
                <div className="flex flex-col items-center justify-center gap-4 text-center py-10 my-auto">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                    <Binary className="h-8 w-8 text-zinc-500" />
                  </div>
                  <div className="max-w-xs transition-all">
                    <p className="font-sans text-sm font-bold text-zinc-300">في انتظار التعليمات</p>
                    <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                      قم بتقديم توجيهات التحليل بالعمود الجانبي لتشغيل المعالج الذكي وبناء كود الواجهة والـ Schema.
                    </p>
                  </div>
                </div>
              )}

              {/* Analyzing State */}
              {status === 'analyzing' && (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center py-12 my-auto">
                  <Loader2 className="h-10 w-10 animate-spin text-emerald-500" />
                  <div>
                    <p className="font-mono text-xs sm:text-sm text-emerald-400 font-bold uppercase tracking-widest">توليد المحتوى والواجهة الخلفية...</p>
                    <p className="text-[11px] text-zinc-500 mt-1">يقوم محرك (GEO) بتحليل جميع أقسام الموقع وتصاميم السكيما الذكية.</p>
                  </div>
                </div>
              )}

              {/* Optimization Done state */}
              {status === 'done' && result && (
                <div className="flex flex-col gap-6 animate-[fadeIn_0.4s_ease_forwards] h-full">
                  
                  {/* Strategy & Overview Section */}
                  <div className="p-4 sm:p-5 rounded-lg border border-zinc-800 bg-zinc-900/25">
                    <h3 className="text-xs font-bold text-emerald-400 mb-3 uppercase tracking-widest border-b border-zinc-800 pb-2">التشريح الاستراتيجي والـ (GEO Diagnostics)</h3>
                    <div className="markdown-body text-xs sm:text-sm text-zinc-300 leading-relaxed max-h-[160px] overflow-y-auto pr-1">
                      <Markdown>{diagnostics}</Markdown>
                    </div>
                  </div>

                  {/* Tabs Switcher for Code & Presentation */}
                  <div className="flex flex-col gap-4 flex-1">
                    
                    <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800 select-none">
                      <button 
                        onClick={() => setActiveTab('frontend')}
                        className={cn("flex-1 py-2 text-xs font-bold rounded-md flex justify-center items-center gap-2 transition-all cursor-pointer", activeTab === 'frontend' ? "bg-zinc-800 text-emerald-400 shadow-sm" : "text-zinc-500 hover:text-zinc-300")}
                      >
                        <Monitor className="h-4 w-4" />
                        <span>الواجهة الأمامية (المحتوى)</span>
                      </button>
                      <button 
                        onClick={() => setActiveTab('backend')}
                        className={cn("flex-1 py-2 text-xs font-bold rounded-md flex justify-center items-center gap-2 transition-all cursor-pointer", activeTab === 'backend' ? "bg-zinc-800 text-emerald-400 shadow-sm" : "text-zinc-500 hover:text-zinc-300")}
                      >
                        <Code className="h-4 w-4" />
                        <span>الواجهة الخلفية (سكيما Schema)</span>
                      </button>
                    </div>

                    {/* View: Frontend Content Panel */}
                    {activeTab === 'frontend' && (
                      <div className="flex flex-col gap-4 animate-[fadeIn_0.2s_ease_forwards] flex-1">
                        
                        {/* Rendering After (Interactive Edit Panel) */}
                        <div className="flex flex-col border border-zinc-800 rounded-lg bg-[#040404] shadow-md flex-1">
                          
                          <div className="flex justify-between items-center p-3 border-b border-zinc-800 bg-zinc-900/30">
                             <div className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                <h4 className="text-[11px] font-bold text-zinc-300">محتوى الواجهات المقترح (للنسخ أو النشر المباشر)</h4>
                             </div>
                             {!isEditingFrontend ? (
                               <button 
                                 onClick={() => setIsEditingFrontend(true)} 
                                 className="text-zinc-400 hover:text-emerald-400 flex items-center gap-1 text-[10px] sm:text-xs font-mono transition-colors cursor-pointer"
                               >
                                 <Edit2 className="h-3 w-3" /> تعديل يدوي
                               </button>
                             ) : (
                               <button 
                                 onClick={() => setIsEditingFrontend(false)} 
                                 className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 text-[10px] sm:text-xs font-mono transition-colors cursor-pointer"
                               >
                                 <Check className="h-3 w-3" /> تم وحفظ التغيير
                               </button>
                             )}
                          </div>
                          
                          <div className="p-4 flex-1">
                            {isEditingFrontend ? (
                              <textarea
                                value={frontendData.optimized}
                                onChange={(e) => setFrontendData({ ...frontendData, optimized: e.target.value })}
                                className="w-full h-56 sm:h-64 rounded bg-zinc-950 border border-emerald-500/30 p-4 font-sans text-xs sm:text-sm leading-relaxed text-zinc-200 focus:border-emerald-500/80 outline-none resize-none"
                              />
                            ) : (
                              <div className="markdown-body text-xs sm:text-sm text-zinc-300 leading-relaxed max-h-[220px] overflow-y-auto pr-1">
                                <Markdown>{frontendData.optimized || "لم يتم العثور على محتوى مقترح."}</Markdown>
                              </div>
                            )}
                          </div>

                        </div>

                      </div>
                    )}

                    {/* View: Backend Technical Schema */}
                    {activeTab === 'backend' && (
                      <div className="flex flex-col gap-4 animate-[fadeIn_0.2s_ease_forwards] flex-1">
                        <div className="flex flex-col border border-zinc-800 rounded-lg bg-[#040404] flex-1">
                          
                          <div className="flex justify-between items-center p-3 border-b border-zinc-800 bg-zinc-900/30">
                             <h4 className="text-xs font-bold text-emerald-400 font-mono">JSON-LD Metadata</h4>
                             <span className="text-[10px] text-zinc-500 font-mono">الإنشاء التلقائي للهيكل التقني (SGE Ready)</span>
                          </div>
                          
                          <div className="p-4 flex-1">
                            <pre className="text-[10px] sm:text-xs font-mono text-emerald-500 bg-black/60 p-4 rounded-md overflow-auto max-h-[240px]" dir="ltr">
                              {backendData.optimized || "{}"}
                            </pre>
                          </div>

                        </div>
                      </div>
                    )}

                  </div>

                  {/* Submission and Rejection gate */}
                  <div className="mt-4 flex flex-col sm:flex-row gap-3 border-t border-zinc-800/80 pt-4 shrink-0">
                    
                    <button
                      onClick={handleApprove}
                      disabled={publishStatus === 'publishing' || !platformToken || (!frontendData.optimized && !backendData.optimized)}
                      className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-3.5 font-bold text-xs sm:text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(16,185,129,0.1)] cursor-pointer"
                    >
                      {publishStatus === 'publishing' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      <span>اعتماد التغييرات وتحديث ({platform})</span>
                    </button>
                    
                    <button
                      onClick={() => {
                         setStatus('idle');
                         setResult(null);
                      }}
                      className="flex items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-6 py-3 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                       <X className="h-4 w-4" />
                       <span>رفض المسودة</span>
                    </button>

                  </div>

                  {/* Success / Error publishing indicators */}
                  {publishStatus === 'error' && publishMsg && (
                    <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 font-mono text-xs text-red-400">
                      خطأ: {publishMsg}
                    </div>
                  )}
                  
                  {publishStatus === 'done' && publishMsg && (
                    <div className="flex items-center gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 font-mono text-xs text-emerald-400">
                      <CheckCircle className="h-4 w-4 shrink-0" />
                      <span>{publishMsg}</span>
                    </div>
                  )}

                </div>
              )}
              
              {/* Internal Error Handling state */}
              {status === 'error' && (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center py-10 my-auto">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20">
                    <Activity className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-bold text-red-400">فشل في معالجة التحديث</p>
                    <p className="text-[11px] text-zinc-500 mt-1">تأكد من رمز المصادقة الموثق وصحة التوجيهات المدخلة.</p>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </main>

      <LegalFooter onNavigate={openLegalPage} />
    </div>
  );
}
