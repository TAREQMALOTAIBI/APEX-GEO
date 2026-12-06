import React, { useState } from 'react';
import { Check, Sparkles, ChevronLeft, CreditCard, X, Loader2 } from 'lucide-react';

interface PricingSectionProps {
  currentPlan: string;
  onPlanActivated: (planName: string) => void;
}

export default function PricingSection({ currentPlan, onPlanActivated }: PricingSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);
  const [storeName, setStoreName] = useState('');
  const [storeEmail, setStoreEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expiry, setExpiry] = useState('');
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const lifetimePlan = {
    id: 'lifetime',
    name: 'باقة مدى الحياة (Lifetime)',
    desc: 'وصول كامل ودائم لجميع أدوات محرك GEO لمتجرك وموقعك دون أي رسوم شهرية أو تجديد.',
    priceText: '89 ر.س',
    priceDetail: 'دفعة واحدة فقط — صلاحية مدى الحياة',
    features: [
      'عمليات فحص وتحليل شاملة غير محدودة مدى الحياة',
      'ربط المتاجر والمواقع (سلة، زد، شوبيفاي، ووردبريس)',
      'تعديل ذكي وتلقائي للواجهة الأمامية مع إمكانية التحرير اليدوي',
      'توليد وحقن سكيما JSON-LD المتقدمة للواجهة الخلفية',
      'تحديث مباشر للمتجر عبر الـ API بعد الاعتماد',
      'جميع التحديثات المستقبلية للمحرك مجاناً للأبد'
    ],
    icon: Sparkles,
    ctaText: 'احصل على الباقة الآن — 89 ر.س'
  };

  const isSelected = currentPlan === lifetimePlan.name;

  const handleOpenCheckout = () => {
    setSelectedPlan(lifetimePlan);
    setCheckoutStatus('idle');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStatus('submitting');
    setTimeout(() => {
      setCheckoutStatus('success');
      setTimeout(() => {
        onPlanActivated(selectedPlan.name);
        setSelectedPlan(null);
        setStoreName('');
        setStoreEmail('');
        setCardNumber('');
        setCvv('');
        setExpiry('');
      }, 1500);
    }, 1500);
  };

  const IconComponent = lifetimePlan.icon;

  return (
    <section id="pricing-section" className="w-full py-20 border-t border-zinc-900 bg-[#090909]/60 relative">
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 text-center">
        {/* Section Title */}
        <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full uppercase">عرض الاشتراك الدائم</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">باقة واحدة مدى الحياة — بدون رسوم متكررة</h2>
        <p className="text-zinc-400 text-sm md:text-base mt-2 max-w-xl mx-auto leading-relaxed">
          ادفع 89 ريال سعودي مرة واحدة فقط واحصل على وصول دائم وكامل لكافة إمكانيات محرك GEO.
        </p>

        {/* Single Centered Lifetime Pricing Card */}
        <div className="mt-14 text-start max-w-md mx-auto">
          <div className="flex flex-col rounded-2xl border border-emerald-500/40 bg-zinc-950/90 p-7 relative transition-all duration-300 shadow-[0_0_40px_rgba(16,185,129,0.08)] hover:-translate-y-1">
            {/* Lifetime Badge */}
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-extrabold text-[10px] tracking-wider px-4 py-1 rounded-full uppercase shadow-md whitespace-nowrap">
              عرض مدى الحياة الحصري ⭐
            </span>

            {/* Active Plan badge */}
            {isSelected && (
              <span className="absolute -top-3 right-6 bg-emerald-500 text-black font-extrabold text-[10px] px-3 py-1 rounded-full whitespace-nowrap">
                باقتك الحالية 🟢
              </span>
            )}

            {/* Card Title & Icon */}
            <div className="flex justify-between items-center mb-4">
              <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800/80">
                <IconComponent className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-[10px] text-emerald-400 font-mono tracking-wider bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                دفعة واحدة للأبد
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-white">{lifetimePlan.name}</h3>
            <p className="text-zinc-400 text-xs mt-2 leading-relaxed">{lifetimePlan.desc}</p>

            {/* Price */}
            <div className="mt-6 mb-6 flex flex-col justify-end border-b border-zinc-900 pb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white tracking-tight">{lifetimePlan.priceText}</span>
                <span className="text-xs text-emerald-400 font-semibold">/ مدى الحياة</span>
              </div>
              <span className="text-xs text-zinc-500 mt-1.5">{lifetimePlan.priceDetail}</span>
            </div>

            {/* Plan features list */}
            <ul className="flex-1 space-y-3">
              {lifetimePlan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                  <div className="h-4.5 w-4.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center scale-95 shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-emerald-400" />
                  </div>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="mt-8">
              <button
                type="button"
                onClick={handleOpenCheckout}
                disabled={isSelected}
                className={`w-full flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-900 border border-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.35)]'
                }`}
              >
                <span>{isSelected ? 'تم تفعيل باقة مدى الحياة على حسابك' : lifetimePlan.ctaText}</span>
                {!isSelected && <ChevronLeft className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal Drawer */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all animate-[fadeIn_0.2s_ease_forwards]" dir="rtl">
          <div className="bg-[#0b0c0d] border border-zinc-800 rounded-2xl w-full max-w-md overflow-hidden relative shadow-2xl animate-[scaleUp_0.3s_ease_forwards]">
            
            {/* Header */}
            <div className="bg-zinc-900/60 p-5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">تفعيل {selectedPlan.name}</h3>
                  <p className="text-[10px] text-zinc-500 font-mono mt-0.5">89 ر.س — دفعة واحدة مدى الحياة</p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-1.5 hover:bg-zinc-800 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Container */}
            <div className="p-6">
              {checkoutStatus === 'success' ? (
                <div className="py-10 text-center flex flex-col items-center justify-center gap-4">
                  <div className="h-16 w-16 bg-emerald-500/15 rounded-full flex items-center justify-center border border-emerald-500/30 text-emerald-400 animate-bounce">
                    <Check className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">تم تفعيل باقة مدى الحياة بنجاح! 🎉</h4>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                      تم تفعيل حساب متجرك بنجاح على <span className="text-emerald-400 font-bold">{selectedPlan.name}</span>. يمكنك الآن استخدام جميع ميزات محرك GEO بلا حدود.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  {/* Store Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 mb-1.5 uppercase">اسم المتجر أو المؤسسة الإلكترونية</label>
                    <input 
                      type="text" 
                      required
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      placeholder="مثال: متجر آبيكس"
                      className="w-full rounded-lg bg-zinc-950 border border-zinc-800 p-2.5 text-xs text-zinc-200 outline-none focus:border-emerald-500/50 transition-all text-right"
                    />
                  </div>

                  {/* Business Email */}
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 mb-1.5 uppercase">البريد الإلكتروني للعمل</label>
                    <input 
                      type="email" 
                      required
                      value={storeEmail}
                      onChange={(e) => setStoreEmail(e.target.value)}
                      placeholder="marketing@store.com"
                      className="w-full rounded-lg bg-zinc-950 border border-zinc-800 p-2.5 text-xs text-zinc-200 outline-none focus:border-emerald-500/50 transition-all text-right"
                    />
                  </div>

                  <div className="border-t border-zinc-800/60 pt-4">
                    <label className="block text-[10px] font-bold text-zinc-400 mb-2 uppercase">بيانات بطاقة الدفع (89 ر.س لمرة واحدة)</label>
                    <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3.5 space-y-3.5">
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                            setCardNumber(val);
                          }}
                          placeholder="4000 1234 5678 9010"
                          className="w-full bg-transparent border-none text-xs text-zinc-200 outline-none font-mono tracking-widest pl-10"
                          dir="ltr"
                        />
                        <CreditCard className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
                      </div>

                      <div className="grid grid-cols-2 gap-3 border-t border-zinc-900 pt-3">
                        <div>
                          <input 
                            type="text" 
                            required
                            maxLength={5}
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-full bg-transparent border-none text-xs text-zinc-200 outline-none font-mono text-center tracking-wider"
                            dir="ltr"
                          />
                        </div>
                        <div className="border-r border-zinc-900">
                          <input 
                            type="password" 
                            required
                            maxLength={3}
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            placeholder="CVV"
                            className="w-full bg-transparent border-none text-xs text-zinc-200 outline-none font-mono text-center tracking-wider"
                            dir="ltr"
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-2 flex items-center gap-1">
                      🔒 دفع آمن لمرة واحدة بقيمة 89 ر.س فقط — بدون أي رسوم مستقبلية.
                    </p>
                  </div>

                  {/* Submit button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={checkoutStatus === 'submitting'}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black py-3.5 font-bold text-xs sm:text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {checkoutStatus === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>جاري تفعيل الباقة...</span>
                        </>
                      ) : (
                        <span>إتمام الدفع وتفعيل الباقة (89 ر.س)</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
