import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function ENTPrep() {
  const { t } = useLang();

  const entSubjects = [
    { name: t('ent.math_lit'), icon: '🔢', type: t('ent.mandatory'), q: '15', color: 'from-blue-500 to-indigo-600' },
    { name: t('ent.reading'), icon: '📖', type: t('ent.mandatory'), q: '20', color: 'from-emerald-500 to-teal-600' },
    { name: t('ent.history_kz'), icon: '🏛️', type: t('ent.mandatory'), q: '20', color: 'from-amber-500 to-orange-600' },
    { name: t('ent.profile1'), icon: '📐', type: t('ent.elective'), q: '35', color: 'from-purple-500 to-violet-600' },
    { name: t('ent.profile2'), icon: '🔬', type: t('ent.elective'), q: '30', color: 'from-rose-500 to-pink-600' },
  ];

  const profileSubjects = [
    { name: t('subj.math'), icon: '📊' }, { name: t('subj.physics'), icon: '⚡' },
    { name: t('subj.chemistry'), icon: '🧪' }, { name: t('subj.biology'), icon: '🧬' },
    { name: t('subj.geography'), icon: '🌏' }, { name: t('subj.world_history'), icon: '🌍' },
    { name: t('subj.english'), icon: '🇬🇧' }, { name: t('subj.informatics'), icon: '💻' },
  ];

  return (
    <section id="ent-prep" className="py-14 sm:py-20 lg:py-28 bg-gradient-to-b from-primary-900 via-primary-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-1/4 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl"/><div className="absolute bottom-1/4 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 rounded-full blur-3xl"/></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 backdrop-blur text-white/90 text-xs sm:text-sm font-medium rounded-full mb-4 sm:mb-6">
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"/>{t('ent.badge')}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            {t('ent.title1')}{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400">{t('ent.title2')}</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-white/70 max-w-2xl mx-auto">{t('ent.subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-10 sm:mb-16 fade-up">
          {entSubjects.map((s, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-white/10 hover:bg-white/15 transition-all duration-300">
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4 shadow-lg`}>{s.icon}</div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1">{s.name}</h3>
              <p className="text-xs text-white/50 mb-2">{s.type}</p>
              <div className="text-xs sm:text-sm text-white/70 font-medium">{s.q} {t('ent.questions')}</div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/10 mb-10 sm:mb-12 fade-up">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6 text-center">{t('ent.profile_title')}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
            {profileSubjects.map(s => (
              <div key={s.name} className="flex items-center gap-2 sm:gap-3 bg-white/5 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-white/10 transition-colors">
                <span className="text-lg sm:text-2xl">{s.icon}</span>
                <span className="text-xs sm:text-sm text-white/90 font-medium">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12 fade-up">
          {[
            { icon: '📝', title: t('ent.format_title'), desc: t('ent.format_desc') },
            { icon: '🎯', title: t('ent.topics_title'), desc: t('ent.topics_desc') },
            { icon: '📊', title: t('ent.solutions_title'), desc: t('ent.solutions_desc') },
          ].map(item => (
            <div key={item.title} className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl mb-3">{item.icon}</div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">{item.title}</h4>
              <p className="text-xs sm:text-sm text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center fade-up">
          <Link to="/generator" className="inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-yellow-400 to-amber-500 text-primary-900 text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl hover:from-yellow-300 hover:to-amber-400 transition-all duration-200 shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
            {t('ent.btn')}
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
          </Link>
          <p className="mt-4 text-xs sm:text-sm text-white/50">{t('ent.note')}</p>
        </div>
      </div>
    </section>
  );
}
