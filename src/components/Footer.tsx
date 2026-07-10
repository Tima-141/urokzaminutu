import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-primary-400 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-base sm:text-lg">У</div>
              <span className="text-lg sm:text-xl font-bold text-white">УрокЗа<span className="text-primary-300">Минуту</span></span>
            </Link>
            <p className="mt-3 sm:mt-4 text-white/60 leading-relaxed max-w-sm text-xs sm:text-sm">{t('footer.desc')}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">{t('footer.service')}</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link to="/generator" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm">{t('footer.generator')}</Link></li>
              <li><a href="#pricing" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm">{t('nav.pricing')}</a></li>
              <li><a href="#faq" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm">{t('nav.faq')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">{t('footer.contacts')}</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="mailto:bestmen801@gmail.com" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm flex items-center gap-2">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span className="break-all">bestmen801@gmail.com</span>
              </a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 text-center text-[10px] sm:text-sm text-white/40">{t('footer.copyright')}</div>
      </div>
    </footer>
  );
}
