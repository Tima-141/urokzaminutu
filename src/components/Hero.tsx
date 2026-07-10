import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLang();

  const scrollToExample = () => {
    const el = document.getElementById('example');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const subjectTags = [
    { name: t('subj.math'), icon: '📐' },
    { name: t('subj.physics'), icon: '⚛️' },
    { name: t('subj.chemistry'), icon: '🧪' },
    { name: t('subj.biology'), icon: '🧬' },
    { name: t('subj.history_kz'), icon: '🏛️' },
    { name: t('subj.english'), icon: '🇬🇧' },
  ];

  return (
    <section className="relative overflow-hidden pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-16 lg:pb-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-blue-50" />
      <div className="absolute top-0 right-0 w-72 sm:w-[600px] h-72 sm:h-[600px] bg-primary-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-100/80 text-primary-700 text-xs sm:text-sm font-medium rounded-full mb-4 sm:mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              {t('hero.badge')}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-900 leading-tight tracking-tight">
              {t('hero.title1')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500">{t('hero.title2')}</span>
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t('hero.subtitle')}{' '}
              <span className="font-semibold text-primary-700">{t('hero.subtitle_accent')}</span>
            </p>

            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
              {subjectTags.map(s => (
                <span key={s.name} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white shadow-sm border border-slate-200 rounded-full text-xs sm:text-sm text-slate-700">
                  <span>{s.icon}</span>{s.name}
                </span>
              ))}
              <span className="inline-flex items-center px-3 py-1.5 bg-primary-100 rounded-full text-xs sm:text-sm text-primary-700 font-medium">{t('hero.more_subjects')}</span>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link to="/generator" className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-green-600 text-white text-base sm:text-lg font-semibold rounded-2xl hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-600/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
                {t('hero.btn_try')}
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
              </Link>
              <button onClick={scrollToExample} className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-primary-700 text-base sm:text-lg font-semibold rounded-2xl border-2 border-primary-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 cursor-pointer active:bg-primary-100">
                {t('hero.btn_example')}
              </button>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6 justify-center lg:justify-start text-xs sm:text-sm text-slate-500">
              {[t('hero.no_reg'), t('hero.free'), t('hero.subjects_count')].map(text => (
                <div key={text} className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden sm:block">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl shadow-slate-200/80 border border-slate-200/60 p-4 sm:p-6 lg:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="flex gap-1 sm:gap-1.5"><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-400 rounded-full"/><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-400 rounded-full"/><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full"/></div>
                <div className="flex-1 h-6 sm:h-7 bg-slate-100 rounded-lg flex items-center px-2 sm:px-3"><span className="text-[10px] sm:text-xs text-slate-400">urokzaminutu.ru/generator</span></div>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-lg flex items-center justify-center text-xs sm:text-sm">⚛️</div>
                  <div><div className="text-xs sm:text-sm font-semibold text-primary-900">{t('subj.physics')}: Законы Ньютона</div><div className="text-[10px] sm:text-xs text-slate-500">10 {t('gen.class')} • ҰБТ</div></div>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="text-[10px] sm:text-xs font-semibold text-purple-700 mb-1 sm:mb-2">🎯 {t('res.goal')}</div><div className="text-xs sm:text-sm text-slate-700">Изучить три закона Ньютона</div></div>
                <div className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="text-[10px] sm:text-xs font-semibold text-slate-700 mb-1 sm:mb-2">📝 {t('res.tasks')}</div><div className="text-xs sm:text-sm text-slate-600">F = ma, m=2 кг, a=3 м/с². F=?</div><div className="text-[10px] sm:text-xs text-green-600 mt-1 font-medium">{t('res.answer')}: 6 Н</div></div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {[{n:t('subj.math'),c:'blue'},{n:t('subj.physics'),c:'purple'},{n:t('subj.chemistry'),c:'green'},{n:t('subj.history_kz'),c:'amber'}].map(s=>(
                    <span key={s.n} className={`text-[10px] sm:text-xs bg-${s.c}-100 text-${s.c}-700 px-2 py-0.5 rounded-full`}>{s.n}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-3 -left-2 sm:-bottom-4 sm:-left-4 bg-white rounded-xl sm:rounded-2xl shadow-lg px-3 py-2 sm:px-4 sm:py-3 border border-slate-100 flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl">⚡</div>
              <div><div className="text-xs sm:text-sm font-bold text-primary-900">60 сек</div><div className="text-[10px] sm:text-xs text-slate-500">{t('hero.generation')}</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
