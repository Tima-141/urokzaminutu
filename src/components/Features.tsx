import { useLang } from '../i18n/LanguageContext';
import { Link } from 'react-router-dom';

export default function Features() {
  const { t } = useLang();

  const features = [
    {
      icon: '📋',
      title: t('features.plan'),
      desc: t('features.plan_desc'),
      color: 'from-blue-500 to-indigo-600',
      bg: 'bg-blue-50',
      lightBg: 'bg-blue-100/50',
      example: '0–5 мин → Приветствие\n5–20 мін → Объяснение\n20–40 мин → Практика',
    },
    {
      icon: '💡',
      title: t('features.explain'),
      desc: t('features.explain_desc'),
      color: 'from-amber-500 to-orange-600',
      bg: 'bg-amber-50',
      lightBg: 'bg-amber-100/50',
      example: '«Уравнение — это весы ⚖️. Что делаем слева, то же делаем справа...»',
    },
    {
      icon: '✏️',
      title: t('features.tasks'),
      desc: t('features.tasks_desc'),
      color: 'from-green-500 to-emerald-600',
      bg: 'bg-green-50',
      lightBg: 'bg-green-100/50',
      example: '1. 3x + 7 = 22 → x = 5 ✓\n2. 5x − 12 = 28 → x = 8 ✓\n3. 4(x−3) = 20 → x = 8 ✓',
    },
    {
      icon: '📝',
      title: t('features.homework'),
      desc: t('features.homework_desc'),
      color: 'from-purple-500 to-violet-600',
      bg: 'bg-purple-50',
      lightBg: 'bg-purple-100/50',
      example: '1. Решите: 6x − 9 = 27\n2. Решите: 2(x+4) = 18\n3. Решите: 8x − 5 = 3x + 25',
    },
    {
      icon: '📊',
      title: t('features.tests'),
      desc: t('features.tests_desc'),
      color: 'from-rose-500 to-pink-600',
      bg: 'bg-rose-50',
      lightBg: 'bg-rose-100/50',
      example: '1. Чему равен x? 2x+6=14\n   а) 3  б) 4 ✓  в) 5  г) 10\n... ещё 11 вопросов',
    },
    {
      icon: '👨‍👩‍👦',
      title: t('features.report'),
      desc: t('features.report_desc'),
      color: 'from-cyan-500 to-teal-600',
      bg: 'bg-cyan-50',
      lightBg: 'bg-cyan-100/50',
      example: '📌 Изучили: тему X\n📊 Результат: 5 из 7\n🎯 Рекомендации: ...',
    },
  ];

  const subjects = [
    { icon: '📐', name: t('subj.math') },
    { icon: '➗', name: t('subj.algebra') },
    { icon: '📏', name: t('subj.geometry') },
    { icon: '⚛️', name: t('subj.physics') },
    { icon: '🧪', name: t('subj.chemistry') },
    { icon: '🧬', name: t('subj.biology') },
    { icon: '🏛️', name: t('subj.history_kz') },
    { icon: '🌍', name: t('subj.world_history') },
    { icon: '🗺️', name: t('subj.geography') },
    { icon: '📝', name: t('subj.russian') },
    { icon: '🇰🇿', name: t('subj.kazakh') },
    { icon: '🇬🇧', name: t('subj.english') },
    { icon: '💻', name: t('subj.informatics') },
    { icon: '📚', name: t('subj.literature') },
  ];

  return (
    <section id="features" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-50 text-primary-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
            {t('features.badge')}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">
            {t('features.title')}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {features.map((f, i) => (
            <div
              key={i}
              className={`fade-up fade-up-delay-${(i % 3) + 1} group relative rounded-xl sm:rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Gradient top bar */}
              <div className={`h-1.5 bg-gradient-to-r ${f.color}`} />
              
              <div className="p-4 sm:p-6">
                {/* Icon + Title */}
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className={`w-11 h-11 sm:w-14 sm:h-14 ${f.bg} rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0`}>
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-lg font-bold text-primary-900">{f.title}</h3>
                    <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{f.desc}</p>
                  </div>
                </div>
                
                {/* Example preview */}
                <div className={`${f.lightBg} rounded-lg sm:rounded-xl p-3 sm:p-4 font-mono text-[10px] sm:text-xs text-slate-600 whitespace-pre-line leading-relaxed border border-slate-100`}>
                  {f.example}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subjects section */}
        <div className="bg-gradient-to-br from-slate-50 to-primary-50/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 fade-up">
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-900 text-center mb-2 sm:mb-3">
            {t('features.subjects_title')}
          </h3>
          <p className="text-center text-xs sm:text-sm text-slate-500 mb-5 sm:mb-6">
            {t('features.subjects_note')}
          </p>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
            {subjects.map((s) => (
              <div
                key={s.name}
                className="flex flex-col items-center gap-1 sm:gap-2 p-2.5 sm:p-4 bg-white rounded-xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border border-slate-100 cursor-default"
              >
                <span className="text-xl sm:text-3xl">{s.icon}</span>
                <span className="text-[9px] sm:text-xs lg:text-sm text-slate-700 font-medium text-center leading-tight">
                  {s.name}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-6 sm:mt-8 text-center">
            <Link
              to="/generator"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-primary-600 text-white text-sm sm:text-base font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              {t('hero.btn_try')}
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
