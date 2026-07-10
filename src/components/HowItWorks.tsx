import { useLang } from '../i18n/LanguageContext';

export default function HowItWorks() {
  const { t } = useLang();
  const steps = [
    { number: '01', icon: '📝', title: t('how.step1_title'), desc: t('how.step1_desc'), color: 'from-primary-500 to-primary-600' },
    { number: '02', icon: '⚡', title: t('how.step2_title'), desc: t('how.step2_desc'), color: 'from-blue-500 to-blue-600' },
    { number: '03', icon: '🎓', title: t('how.step3_title'), desc: t('how.step3_desc'), color: 'from-green-500 to-green-600' },
  ];

  return (
    <section id="how-it-works" className="py-14 sm:py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-50 text-primary-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">{t('how.badge')}</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">{t('how.title')}</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">{t('how.subtitle')}</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 relative">
          <div className="hidden sm:block absolute top-20 sm:top-24 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-primary-200 via-blue-200 to-green-200" />
          {steps.map((step, i) => (
            <div key={step.number} className={`fade-up fade-up-delay-${i + 1} text-center relative`}>
              <div className="relative inline-block mb-4 sm:mb-6">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shadow-lg relative z-10`}>{step.icon}</div>
                <div className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full shadow-md flex items-center justify-center text-[10px] sm:text-xs font-bold text-primary-700 border-2 border-primary-100 z-20">{step.number}</div>
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-primary-900 mb-2 sm:mb-3">{step.title}</h3>
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
