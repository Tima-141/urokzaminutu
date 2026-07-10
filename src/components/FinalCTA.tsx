import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function FinalCTA() {
  const { t } = useLang();
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary-600/20 rounded-full blur-3xl"/><div className="absolute bottom-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-600/20 rounded-full blur-3xl"/></div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 backdrop-blur text-white/80 text-xs sm:text-sm font-medium rounded-full mb-4 sm:mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>{t('cta.badge')}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            {t('cta.title1')}{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-300">{t('cta.title2')}</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed px-2">{t('cta.subtitle')}</p>
          <div className="mt-8 sm:mt-10">
            <Link to="/generator" className="inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 bg-green-500 text-white text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl hover:bg-green-600 transition-all duration-200 shadow-lg shadow-green-500/30 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
              {t('cta.btn')} <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </Link>
          </div>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[10px] sm:text-sm text-white/50">
            {[t('cta.no_reg'), t('cta.no_card'), t('cta.unlimited')].map(text => (
              <div key={text} className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>{text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
