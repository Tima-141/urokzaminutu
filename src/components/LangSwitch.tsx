import { useLang } from '../i18n/LanguageContext';

export default function LangSwitch() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center bg-slate-100 rounded-lg p-0.5 text-xs sm:text-sm font-medium">
      <button
        onClick={() => setLang('ru')}
        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md transition-all duration-200 cursor-pointer ${
          lang === 'ru'
            ? 'bg-white text-primary-700 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        Рус
      </button>
      <button
        onClick={() => setLang('kz')}
        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md transition-all duration-200 cursor-pointer ${
          lang === 'kz'
            ? 'bg-white text-primary-700 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        Қаз
      </button>
    </div>
  );
}
