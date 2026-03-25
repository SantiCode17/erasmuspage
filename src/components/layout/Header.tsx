import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import { useTranslation } from 'react-i18next';
import Logo from '../ui/Logo';

/* ───────────────── Navigation structure ───────────────── */
interface NavChild {
  labelKey: string;
  href: string;
}

interface NavItem {
  labelKey: string;
  href?: string;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { labelKey: 'nav.home', href: '/' },
  {
    labelKey: 'nav.projects',
    children: [
      { labelKey: 'KA122-SCH · Democralfa', href: '/proyecto-ka122' },
      { labelKey: 'KA121 · 2026', href: '/proyecto-ka121' },
    ],
  },
  {
    labelKey: 'nav.info',
    children: [
      { labelKey: 'nav.studentGuide', href: '/guia-estudiante' },
      { labelKey: 'nav.destinations', href: '/destinos' },
      { labelKey: 'nav.experiences', href: '/experiencias' },
    ],
  },
  {
    labelKey: 'nav.resources',
    children: [
      { labelKey: 'nav.tools', href: '/herramientas' },
      { labelKey: 'nav.blog', href: '/blog' },
      { labelKey: 'nav.faq', href: '/recursos' },
    ],
  },
  { labelKey: 'nav.parents', href: '/zona-padres' },
  {
    labelKey: 'nav.teachers',
    children: [
      { labelKey: 'nav.teacherPanel', href: '/profesores' },
      { labelKey: 'Job Shadowing', href: '/job-shadowing' },
    ],
  },
];

const languages = [
  { code: 'es', label: 'ES', flag: '🇪🇸' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
];

/* ─────────────────── Component ─────────────────── */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { isDark, toggleTheme } = useThemeStore();
  const { t, i18n } = useTranslation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close everything on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    if (activeDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [activeDropdown]);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const toggleDropdown = (key: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === key ? null : key);
  };

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setActiveDropdown(null);
  };

  /** Translate i18n keys (nav.*); return literal strings as-is */
  const label = (key: string) => (key.startsWith('nav.') ? t(key) : key);

  /** Is any child route active? */
  const isChildActive = (children?: NavChild[]) =>
    children?.some((c) => location.pathname === c.href);

  return (
    <header
      ref={navRef}
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-dark-bg/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav role="navigation" aria-label="Navegación principal" className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* ─── Logo ─── */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0" aria-label="Ir a inicio">
            <Logo className="h-10 sm:h-12 w-auto" />
            <div className="hidden sm:block leading-tight">
              <span className="block text-base font-bold text-eu-blue dark:text-white">Erasmus+</span>
              <span className="block text-[10px] text-text-secondary dark:text-gray-400">IES Enrique Tierno Galván</span>
            </div>
          </Link>

          {/* ─── Desktop Nav ─── */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.labelKey} className="relative">
                {item.children ? (
                  <button
                    onClick={(e) => toggleDropdown(item.labelKey, e)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      activeDropdown === item.labelKey || isChildActive(item.children)
                        ? 'text-eu-blue dark:text-neon-green bg-eu-blue/10 dark:bg-neon-green/10'
                        : 'text-text-primary dark:text-white hover:text-eu-blue dark:hover:text-neon-green hover:bg-gray-100 dark:hover:bg-white/5'
                    }`}
                    aria-expanded={activeDropdown === item.labelKey}
                    aria-haspopup="true"
                  >
                    {label(item.labelKey)}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === item.labelKey ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    to={item.href!}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      location.pathname === item.href
                        ? 'text-eu-blue dark:text-neon-green bg-eu-blue/10 dark:bg-neon-green/10'
                        : 'text-text-primary dark:text-white hover:text-eu-blue dark:hover:text-neon-green hover:bg-gray-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {label(item.labelKey)}
                  </Link>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.labelKey && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-dark-card rounded-xl p-1.5 shadow-xl border border-gray-100 dark:border-gray-700/50"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className={`block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                            location.pathname === child.href
                              ? 'text-eu-blue dark:text-neon-green bg-eu-blue/10 dark:bg-neon-green/10 font-medium'
                              : 'text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-white/5'
                          }`}
                        >
                          {label(child.labelKey)}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* ─── Right-side actions ─── */}
          <div className="flex items-center gap-1 sm:gap-2">

            {/* Language switcher — desktop */}
            <div className="relative hidden sm:block">
              <button
                onClick={(e) => toggleDropdown('lang', e)}
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Cambiar idioma"
              >
                <Globe className="w-4 h-4 text-text-secondary dark:text-gray-400" />
                <span className="text-sm font-medium">
                  {languages.find((l) => l.code === i18n.language)?.flag || '🇪🇸'}
                </span>
              </button>

              <AnimatePresence>
                {activeDropdown === 'lang' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full right-0 mt-1 w-36 bg-white dark:bg-dark-card rounded-xl p-1.5 shadow-xl border border-gray-100 dark:border-gray-700/50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                          i18n.language === lang.code
                            ? 'bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green font-medium'
                            : 'hover:bg-gray-50 dark:hover:bg-white/5'
                        }`}
                      >
                        <span className="text-lg leading-none">{lang.flag}</span>
                        {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
              aria-label={isDark ? 'Modo claro' : 'Modo oscuro'}
            >
              <motion.div initial={false} animate={{ rotate: isDark ? 180 : 0 }} transition={{ duration: 0.3 }}>
                {isDark ? <Sun className="w-5 h-5 text-eu-yellow" /> : <Moon className="w-5 h-5 text-eu-blue" />}
              </motion.div>
            </button>

            {/* CTA — desktop only */}
            <Link to="/solicitud" className="hidden lg:inline-flex btn-primary text-sm !py-2 !px-4">
              {t('nav.apply')}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* ─── Mobile Menu ─── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden overflow-hidden"
            >
              <div className="py-3 border-t border-gray-200 dark:border-gray-700 max-h-[calc(100vh-64px)] overflow-y-auto overscroll-contain">
                {navItems.map((item) => (
                  <div key={item.labelKey}>
                    {item.children ? (
                      <>
                        <button
                          onClick={(e) => toggleDropdown(item.labelKey, e)}
                          className="w-full flex items-center justify-between px-4 py-3.5 text-base font-semibold text-text-primary dark:text-white"
                        >
                          {label(item.labelKey)}
                          <ChevronDown className={`w-5 h-5 text-text-secondary transition-transform ${activeDropdown === item.labelKey ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.labelKey && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="bg-gray-50 dark:bg-dark-card"
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  to={child.href}
                                  className={`block px-8 py-3 text-[15px] transition-colors ${
                                    location.pathname === child.href
                                      ? 'text-eu-blue dark:text-neon-green font-medium'
                                      : 'text-text-secondary dark:text-gray-300'
                                  }`}
                                >
                                  {label(child.labelKey)}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.href!}
                        className={`block px-4 py-3.5 text-base font-semibold transition-colors ${
                          location.pathname === item.href
                            ? 'text-eu-blue dark:text-neon-green'
                            : 'text-text-primary dark:text-white'
                        }`}
                      >
                        {label(item.labelKey)}
                      </Link>
                    )}
                  </div>
                ))}

                {/* Mobile language + CTA */}
                <div className="px-4 pt-4 mt-2 border-t border-gray-200 dark:border-gray-700 space-y-4 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Idioma</p>
                    <div className="flex gap-2">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => changeLanguage(lang.code)}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                            i18n.language === lang.code
                              ? 'bg-eu-blue text-white dark:bg-neon-green dark:text-dark-bg'
                              : 'bg-gray-100 dark:bg-gray-800 text-text-primary dark:text-white'
                          }`}
                        >
                          <span>{lang.flag}</span>
                          <span>{lang.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Link to="/solicitud" className="block w-full btn-primary text-center !py-3">
                    {t('nav.apply')}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
