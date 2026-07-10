import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

export default function FAQ() {
  const { t, lang } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = lang === 'kz' ? [
    { q: 'Қандай пәндерді қолдайды?', a: 'Сервис 14 пәнді қолдайды: Математика, Алгебра, Геометрия, Физика, Химия, Биология, Орыс тілі, Қазақ тілі, Ағылшын тілі, Қазақстан тарихы, Дүниежүзі тарихы, География, Информатика және Әдебиет. Сондай-ақ ҰБТ-ға дайындық қолжетімді.' },
    { q: 'ҰБТ-ға дайындыққа жарай ма?', a: 'Иә! Сервис барлық міндетті пәндер (Мат. сауаттылық, Оқу сауаттылығы, ҚР тарихы) және бейіндік пәндер бойынша ҰБТ форматында тапсырмалар генерациялайды.' },
    { q: 'Бұл мұғалімді алмастыра ма?', a: 'Жоқ. Бұл мұғалімге дайындыққа уақытты үнемдеуге көмектесетін құрал. Сіз әлі де сабақ өткізесіз және оқушымен жұмыс істейсіз.' },
    { q: 'Материалдарды өзгертуге бола ма?', a: 'Иә. Нәтижені көшіріп, өзіңізге қолайлы етіп өзгерте аласыз.' },
    { q: 'Тапсырмалар қаншалықты дұрыс?', a: 'AI мектеп бағдарламасы негізінде тапсырмалар жасайды. Сабақ алдында жауаптарды тексеруді ұсынамыз.' },
    { q: 'Сервис тегін бе?', a: 'Иә, сервис толығымен тегін. Барлық функциялар тіркеусіз және шектеусіз қолжетімді.' },
  ] : [
    { q: 'Какие предметы поддерживает?', a: 'Сервис поддерживает 14 предметов: Математика, Алгебра, Геометрия, Физика, Химия, Биология, Русский язык, Казахский язык, Английский язык, История Казахстана, Всемирная история, География, Информатика и Литература. Также доступна подготовка к ЕНТ.' },
    { q: 'Подходит ли для подготовки к ЕНТ?', a: 'Да! Сервис генерирует задания в формате ЕНТ по всем обязательным предметам (Мат. грамотность, Грамотность чтения, История Казахстана) и профильным предметам.' },
    { q: 'Это заменит учителя?', a: 'Нет. Это инструмент, который помогает учителю экономить время на подготовке. Вы по-прежнему проводите урок и работаете с учеником.' },
    { q: 'Можно ли редактировать материалы?', a: 'Да. Вы можете скопировать результат и изменить его под себя.' },
    { q: 'Насколько точные задания?', a: 'AI создаёт задания на основе школьной программы. Мы рекомендуем проверять ответы перед уроком.' },
    { q: 'Сервис бесплатный?', a: 'Да, сервис полностью бесплатный. Все функции доступны без регистрации и без ограничений.' },
  ];

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-50 text-primary-600 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">{t('faq.badge')}</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-900">{t('faq.title')}</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600">{t('faq.subtitle')}</p>
        </div>
        <div className="space-y-3 sm:space-y-4 fade-up">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-200 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-200 hover:border-primary-200">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-4 sm:p-5 md:p-6 text-left cursor-pointer group">
                <span className="text-sm sm:text-base md:text-lg font-semibold text-primary-900 pr-3 sm:pr-4 group-hover:text-primary-700 transition-colors">{faq.q}</span>
                <div className={`w-7 h-7 sm:w-8 sm:h-8 bg-primary-50 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${openIndex === i ? 'bg-primary-100 rotate-180' : ''}`}>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
                </div>
              </button>
              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
