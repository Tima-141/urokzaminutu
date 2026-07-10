import { useLang } from '../i18n/LanguageContext';

export default function Testimonials() {
  const { t, lang } = useLang();
  const testimonials = lang === 'kz' ? [
    { name: 'Анна М.', role: 'Математика репетиторы', text: 'Бұрын әр сабаққа дайындыққа бір сағат жұмсайтынмын. Енді — 5 минут. Материалдар тамаша, оқушыларға ұнайды.', avatar: 'А', color: 'bg-rose-100 text-rose-600' },
    { name: 'Дмитрий К.', role: 'Физика мұғалімі', text: 'Бақылау және үй тапсырмаларын жасау үшін пайдаланамын. Уақытты өте үнемдейді. Барлық әріптестерге ұсынамын.', avatar: 'Д', color: 'bg-blue-100 text-blue-600' },
    { name: 'Айгүл Т.', role: 'ҰБТ репетиторы', text: 'Барлық пәндер бойынша ҰБТ форматында тапсырмалар генерациялайды. Оқушыларды емтиханға дайындау үшін өте ыңғайлы.', avatar: 'А', color: 'bg-green-100 text-green-600' },
  ] : [
    { name: 'Анна М.', role: 'Репетитор по математике', text: 'Раньше тратила час на подготовку к каждому уроку. Теперь — 5 минут. Материалы отличные, ученикам нравится.', avatar: 'А', color: 'bg-rose-100 text-rose-600' },
    { name: 'Дмитрий К.', role: 'Учитель физики', text: 'Использую для создания контрольных и домашних заданий. Экономит кучу времени. Рекомендую всем коллегам.', avatar: 'Д', color: 'bg-blue-100 text-blue-600' },
    { name: 'Айгуль Т.', role: 'Репетитор ЕНТ', text: 'Генерирует задания в формате ЕНТ по всем предметам. Очень удобно для подготовки учеников к экзамену.', avatar: 'А', color: 'bg-green-100 text-green-600' },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-50 text-primary-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">{t('reviews.badge')}</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">{t('reviews.title')}</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">{t('reviews.subtitle')}</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((item, i) => (
            <div key={i} className={`fade-up fade-up-delay-${i+1} bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-5 sm:p-6 lg:p-8 hover:shadow-lg transition-all duration-300 relative`}>
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-3xl sm:text-4xl text-slate-100 font-serif leading-none">"</div>
              <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4">{[...Array(5)].map((_,j)=><svg key={j} className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}</div>
              <p className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed mb-4 sm:mb-6 relative z-10">«{item.text}»</p>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className={`w-9 h-9 sm:w-11 sm:h-11 ${item.color} rounded-full flex items-center justify-center font-bold text-sm sm:text-lg`}>{item.avatar}</div>
                <div><div className="text-sm sm:text-base font-semibold text-primary-900">{item.name}</div><div className="text-[10px] sm:text-sm text-slate-500">{item.role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
