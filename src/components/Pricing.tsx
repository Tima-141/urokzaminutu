import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function Pricing() {
  const { t } = useLang();
  const features = [t('pf.unlimited'), t('pf.all_features'), t('pf.no_reg'), t('pf.plan'), t('pf.explanation'), t('pf.tasks'), t('pf.homework'), t('pf.test'), t('pf.report'), t('pf.copy'), t('pf.adaptive')];

  return (
    <section id="pricing" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-green-50 text-green-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">{t('pricing.badge')}</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">{t('pricing.title')}</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">{t('pricing.subtitle')}</p>
        </div>
        <div className="max-w-lg mx-auto fade-up">
          <div className="relative rounded-2xl sm:rounded-3xl border-2 border-green-200 shadow-xl shadow-green-100/50 bg-white overflow-hidden">
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center py-2.5 sm:py-3 text-xs sm:text-sm font-bold">{t('pricing.top_badge')}</div>
            <div className="p-5 sm:p-8 pt-14 sm:pt-16">
              <div className="text-center mb-6 sm:mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-2xl mb-3 sm:mb-4"><span className="text-3xl sm:text-4xl">🚀</span></div>
                <h3 className="text-xl sm:text-2xl font-bold text-primary-900">{t('pricing.full_access')}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{t('pricing.for_all')}</p>
              </div>
              <div className="flex items-baseline justify-center mb-6 sm:mb-8">
                <span className="text-5xl sm:text-6xl font-extrabold text-green-600">0 ₽</span>
                <span className="text-slate-500 text-lg sm:text-xl ml-2">{t('pricing.forever')}</span>
              </div>
              <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                {features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-700">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>{f}
                  </li>
                ))}
              </ul>
              <Link to="/generator" className="block w-full text-center px-6 sm:px-8 py-3.5 sm:py-4 bg-green-600 text-white text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-600/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">{t('pricing.btn')} →</Link>
              <p className="text-center text-[10px] sm:text-sm text-slate-400 mt-3 sm:mt-4">{t('pricing.no_card')}</p>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-4 text-center">
            <div className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">♾️</div><div className="text-xs sm:text-sm font-semibold text-primary-900">{t('pricing.unlimited')}</div><div className="text-[10px] sm:text-xs text-slate-500">{t('pricing.generations')}</div></div>
            <div className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">🔓</div><div className="text-xs sm:text-sm font-semibold text-primary-900">{t('pricing.no_reg')}</div><div className="text-[10px] sm:text-xs text-slate-500">{t('pricing.start_now')}</div></div>
            <div className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">💚</div><div className="text-xs sm:text-sm font-semibold text-primary-900">{t('pricing.forever_free')}</div><div className="text-[10px] sm:text-xs text-slate-500">{t('pricing.free_word')}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
