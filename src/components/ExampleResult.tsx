import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function ExampleResult() {
  const { lang, t } = useLang();
  const isKz = lang === 'kz';

  return (
    <section id="example" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-50 text-primary-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
            {t('example.badge')}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">
            {t('example.title')}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">
            {t('example.subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto fade-up">
          <div className="bg-gradient-to-br from-slate-50 to-primary-50/30 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-blue-600 px-4 sm:px-6 md:px-8 py-4 sm:py-5">
              <div className="flex flex-wrap items-center gap-2 text-white">
                <span className="bg-white/20 backdrop-blur px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm font-medium">
                  7 {isKz ? 'сынып' : 'класс'}
                </span>
                <span className="bg-white/20 backdrop-blur px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm font-medium">
                  {isKz ? 'Орта деңгей' : 'Средний уровень'}
                </span>
                <span className="bg-white/20 backdrop-blur px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm font-medium">
                  60 {isKz ? 'минут' : 'минут'}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mt-2 sm:mt-3">
                {isKz ? 'Сызықтық теңдеулер' : 'Линейные уравнения'}
              </h3>
            </div>

            <div className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
              {/* Goal */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="text-base sm:text-lg">🎯</span>
                  <h4 className="text-sm sm:text-base font-bold text-primary-900">{t('res.goal')}</h4>
                </div>
                <p className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed">
                  {isKz
                    ? 'Оқушыны ax + b = c түріндегі сызықтық теңдеулерді шешуге, мүшелерді тасымалдау принципін түсінуге және жауапты қоюмен тексеруге үйрету.'
                    : 'Научить ученика решать линейные уравнения вида ax + b = c, понимать принцип переноса слагаемых и проверять ответ подстановкой.'}
                </p>
              </div>

              {/* Explanation */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="text-base sm:text-lg">💡</span>
                  <h4 className="text-sm sm:text-base font-bold text-primary-900">{t('res.explanation')}</h4>
                </div>
                <p className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed">
                  {isKz
                    ? 'Теңдеуді таразы деп елестет ⚖️. «Тең» белгісінің сол жағы мен оң жағында таразы табақшалары тұр. Таразы тепе-теңдікте қалуы үшін екі жағымен бірдей әрекет жасау керек.'
                    : 'Представь, что уравнение — это весы ⚖️. Слева и справа от знака «равно» стоят чаши весов. Чтобы весы оставались в равновесии, нужно делать одинаковые действия с обеими сторонами.'}
                </p>
                <p className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed mt-2">
                  {isKz
                    ? 'Мысалы, екі табақшаға бірдей жүк қоссаң немесе алсаң — таразы тепе-теңдікте қалады. Теңдеумен де дәл солай.'
                    : 'Например, если к обеим чашам добавить одинаковый груз или убрать — весы останутся в равновесии. Точно так же и с уравнением.'}
                </p>
              </div>

              {/* Tasks */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="text-base sm:text-lg">✏️</span>
                  <h4 className="text-sm sm:text-base font-bold text-primary-900">{t('res.tasks')}</h4>
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 bg-slate-50 rounded-lg sm:rounded-xl">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">1</span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm text-slate-800 font-medium">
                        {isKz ? 'Теңдеуді шешіңіз: 3x + 7 = 22' : 'Решите уравнение: 3x + 7 = 22'}
                      </p>
                      <p className="text-[10px] sm:text-sm text-green-600 mt-0.5 sm:mt-1 font-medium">
                        {t('res.answer')}: x = 5
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 bg-slate-50 rounded-lg sm:rounded-xl">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">2</span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm text-slate-800 font-medium">
                        {isKz ? 'Теңдеуді шешіңіз: 5x − 12 = 28' : 'Решите уравнение: 5x − 12 = 28'}
                      </p>
                      <p className="text-[10px] sm:text-sm text-green-600 mt-0.5 sm:mt-1 font-medium">
                        {t('res.answer')}: x = 8
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] sm:text-sm text-slate-500 italic pl-8 sm:pl-10">
                    {isKz ? '...толық нұсқада тағы 5 тапсырма' : '...ещё 5 заданий в полной версии'}
                  </div>
                </div>
              </div>

              {/* Plan preview */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="text-base sm:text-lg">📋</span>
                  <h4 className="text-sm sm:text-base font-bold text-primary-900">
                    {isKz ? 'Сабақ жоспары (фрагмент)' : 'План урока (фрагмент)'}
                  </h4>
                </div>
                <div className="space-y-2">
                  {(isKz ? [
                    { time: '0–5 мин', text: 'Сәлемдесу, үй тапсырмасын тексеру' },
                    { time: '5–20 мин', text: 'Мысалдармен жаңа тақырыпты түсіндіру' },
                    { time: '20–45 мин', text: 'Практика: тапсырмаларды бірге шешу' },
                  ] : [
                    { time: '0–5 мин', text: 'Приветствие, проверка домашнего задания' },
                    { time: '5–20 мин', text: 'Объяснение новой темы с примерами' },
                    { time: '20–45 мин', text: 'Практика: решение заданий вместе' },
                  ]).map((item) => (
                    <div key={item.time} className="flex items-start sm:items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                      <span className="text-slate-400 font-mono w-14 sm:w-16 shrink-0">{item.time}</span>
                      <span className="text-slate-700">{item.text}</span>
                    </div>
                  ))}
                  <div className="text-[10px] sm:text-sm text-slate-500 italic pl-16 sm:pl-[76px]">
                    {isKz ? '...толық нұсқада жалғасы' : '...продолжение в полной версии'}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center pt-2 sm:pt-4">
                <Link
                  to="/generator"
                  className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white text-sm sm:text-base lg:text-lg font-semibold rounded-xl sm:rounded-2xl hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-600/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                  {t('example.btn')}
                  <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
