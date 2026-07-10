import { useLang } from '../i18n/LanguageContext';

export default function ForWhom() {
  const { t, lang } = useLang();
  const audiences = lang === 'kz' ? [
    { icon: '👨‍🏫', title: 'Репетиторлар', desc: 'Кез келген пән бойынша сабаққа дайындыққа күніне 2-3 сағат үнемдеңіз.', features: ['5-11 сыныптардың барлық пәндері', 'Жауаптары бар тапсырмалар', 'Ата-аналарға есептер'], gradient: 'from-primary-500 to-blue-500', bg: 'bg-primary-50' },
    { icon: '🏫', title: 'Мектеп мұғалімдері', desc: 'Әр сынып пен пән бойынша әртүрлі материалдар жасаңыз.', features: ['Деңгейлік тапсырмалар', 'Бақылау жұмыстары', 'Сабақ жоспарлары'], gradient: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50' },
    { icon: '🏆', title: 'ҰБТ-ға дайындық', desc: 'Барлық міндетті және бейіндік пәндер бойынша ҰБТ-ға толық дайындық.', features: ['ҰБТ форматы', 'Барлық бейіндік пәндер', 'Математикалық сауаттылық'], gradient: 'from-amber-500 to-orange-500', bg: 'bg-amber-50' },
    { icon: '📚', title: 'Өздік дайындық', desc: 'Оқушылар тақырыптарды қайталау үшін материалдарды өздері жасай алады.', features: ['Түсінікті түсіндірмелер', 'Жауаптарымен жаттығулар', 'Тексеруге арналған тесттер'], gradient: 'from-purple-500 to-violet-500', bg: 'bg-purple-50' },
  ] : [
    { icon: '👨‍🏫', title: 'Репетиторы', desc: 'Экономьте 2–3 часа в день на подготовке уроков по любым предметам.', features: ['Все предметы 5-11 классов', 'Задания с ответами', 'Отчёты для родителей'], gradient: 'from-primary-500 to-blue-500', bg: 'bg-primary-50' },
    { icon: '🏫', title: 'Школьные учителя', desc: 'Создавайте разнообразные материалы для каждого класса и предмета.', features: ['Дифференцированные задания', 'Контрольные работы', 'Планы уроков'], gradient: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50' },
    { icon: '🏆', title: 'Подготовка к ЕНТ', desc: 'Полная подготовка к ЕНТ по всем обязательным и профильным предметам.', features: ['Формат ЕНТ', 'Все профильные предметы', 'Мат. грамотность'], gradient: 'from-amber-500 to-orange-500', bg: 'bg-amber-50' },
    { icon: '📚', title: 'Самоподготовка', desc: 'Ученики могут сами генерировать материалы для повторения тем.', features: ['Понятные объяснения', 'Практика с ответами', 'Тесты для проверки'], gradient: 'from-purple-500 to-violet-500', bg: 'bg-purple-50' },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-50 text-primary-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">{t('whom.badge')}</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">{t('whom.title')}</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">{t('whom.subtitle')}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {audiences.map((item, i) => (
            <div key={i} className={`fade-up fade-up-delay-${i+1} group relative rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}>
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient}`}/>
              <div className={`w-12 h-12 sm:w-14 sm:h-14 ${item.bg} rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4`}>{item.icon}</div>
              <h3 className="text-base sm:text-lg font-bold text-primary-900 mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 sm:mb-4">{item.desc}</p>
              <ul className="space-y-1.5 sm:space-y-2">
                {item.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>{f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
