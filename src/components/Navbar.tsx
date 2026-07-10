import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import LangSwitch from './LangSwitch';
import AuthModal from './AuthModal';

export default function Navbar() {
  const { t } = useLang();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);
  useEffect(() => { document.body.style.overflow = isOpen ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [isOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }
  };

  const navLinks = [
    { label: t('nav.features'), id: 'features' },
    { label: t('nav.ent'), id: 'ent-prep' },
    { label: t('nav.pricing'), id: 'pricing' },
    { label: t('nav.faq'), id: 'faq' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-md">У</div>
              <span className="text-base sm:text-lg lg:text-xl font-bold text-primary-900">УрокЗа<span className="text-primary-600">Минуту</span></span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {isHome
                ? navLinks.map(l => <button key={l.id} onClick={() => scrollToSection(l.id)} className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors cursor-pointer">{l.label}</button>)
                : navLinks.map(l => <Link key={l.id} to={`/#${l.id}`} className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">{l.label}</Link>)
              }
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <LangSwitch />
              {user ? (
                <Link to="/generator" className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
                  {t('nav.generator_short') || 'Генератор'}
                </Link>
              ) : (
                <button onClick={() => setShowAuth(true)} className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer">
                  {t('nav.try')}
                </button>
              )}
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <LangSwitch />
              {user && (
                <Link to="/generator" className="p-2 rounded-lg text-primary-600 hover:bg-slate-100">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
                </Link>
              )}
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 -mr-1 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" aria-label="Меню">
                {isOpen
                  ? <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                  : <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
                }
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsOpen(false)} />
        <div className={`absolute top-14 sm:top-16 left-0 right-0 bg-white border-t border-slate-100 shadow-2xl transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}>
          <div className="px-5 py-5 space-y-1">
            {isHome
              ? navLinks.map(l => <button key={l.id} onClick={() => scrollToSection(l.id)} className="block w-full text-left px-4 py-3.5 text-base font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-xl transition-colors">{l.label}</button>)
              : navLinks.map(l => <Link key={l.id} to={`/#${l.id}`} className="block px-4 py-3.5 text-base font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-xl transition-colors">{l.label}</Link>)
            }
            <div className="pt-3 pb-1">
              {user ? (
                <Link to="/generator" className="block w-full text-center px-5 py-3.5 bg-primary-600 text-white text-base font-semibold rounded-xl hover:bg-primary-700 transition-colors">
                  {t('nav.generator_short') || 'Генератор'}
                </Link>
              ) : (
                <button onClick={() => { setIsOpen(false); setShowAuth(true); }} className="block w-full text-center px-5 py-3.5 bg-green-600 text-white text-base font-semibold rounded-xl hover:bg-green-700 transition-colors">
                  {t('nav.try')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
