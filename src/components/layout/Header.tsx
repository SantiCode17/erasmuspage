import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import Logo from '../ui/Logo';

const navItems = [
  {
    label: 'Inicio',
    href: '/',
  },
  {
    label: 'Información',
    children: [
      { label: 'Guía del Estudiante', href: '/guia-estudiante' },
      { label: 'Destinos', href: '/destinos' },
      { label: 'Experiencias', href: '/experiencias' },
    ],
  },
  {
    label: 'Recursos',
    children: [
      { label: 'Herramientas', href: '/herramientas' },
      { label: 'Blog', href: '/blog' },
      { label: 'FAQ y Documentos', href: '/recursos' },
    ],
  },
  {
    label: 'Zona de Padres',
    href: '/zona-padres',
  },
  {
    label: 'Profesores',
    href: '/profesores',
  },
];

const languages = [
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [currentLang, setCurrentLang] = useState('es');
  const location = useLocation();
  const { isDark, toggleTheme } = useThemeStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-dark-bg/90 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav
        role="navigation"
        aria-label="Navegación principal"
        className="container mx-auto px-4 lg:px-8"
      >
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 z-10"
            aria-label="Ir a inicio - Erasmus+ High School Experience"
          >
            <Logo className="h-12 w-auto" />
            <div className="hidden sm:block">
              <span className="block text-lg font-bold text-eu-blue dark:text-white">
                Erasmus+
              </span>
              <span className="block text-xs text-text-secondary dark:text-gray-400">
                High School Experience
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                {item.children ? (
                  <button
                    onClick={() => handleDropdownToggle(item.label)}
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeDropdown === item.label
                        ? 'text-eu-blue dark:text-neon-green bg-eu-blue/10 dark:bg-neon-green/10'
                        : 'text-text-primary dark:text-white hover:text-eu-blue dark:hover:text-neon-green hover:bg-gray-100 dark:hover:bg-white/5'
                    }`}
                    aria-expanded={activeDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      location.pathname === item.href
                        ? 'text-eu-blue dark:text-neon-green bg-eu-blue/10 dark:bg-neon-green/10'
                        : 'text-text-primary dark:text-white hover:text-eu-blue dark:hover:text-neon-green hover:bg-gray-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 glass-card p-2 shadow-xl"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                            location.pathname === child.href
                              ? 'text-eu-blue dark:text-neon-green bg-eu-blue/10 dark:bg-neon-green/10'
                              : 'text-text-primary dark:text-white hover:text-eu-blue dark:hover:text-neon-green hover:bg-gray-100 dark:hover:bg-white/5'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => handleDropdownToggle('language')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Cambiar idioma"
              >
                <Globe className="w-5 h-5" />
                <span className="text-lg">
                  {languages.find((l) => l.code === currentLang)?.flag}
                </span>
              </button>

              <AnimatePresence>
                {activeDropdown === 'language' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-40 glass-card p-2 shadow-xl"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setCurrentLang(lang.code);
                          setActiveDropdown(null);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                          currentLang === lang.code
                            ? 'bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green'
                            : 'hover:bg-gray-100 dark:hover:bg-white/5'
                        }`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span>{lang.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDark ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-eu-yellow" />
                ) : (
                  <Moon className="w-5 h-5 text-eu-blue" />
                )}
              </motion.div>
            </button>

            {/* CTA Button */}
            <Link
              to="/solicitud"
              className="hidden md:inline-flex btn-primary text-sm"
            >
              ¡Solicita tu Plaza!
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 border-t border-gray-200 dark:border-gray-700">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() => handleDropdownToggle(item.label)}
                          className="w-full flex items-center justify-between px-4 py-3 text-lg font-medium"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${
                              activeDropdown === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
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
                                  className="block px-8 py-3 text-text-secondary dark:text-gray-300 hover:text-eu-blue dark:hover:text-neon-green"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className="block px-4 py-3 text-lg font-medium"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
                
                <div className="mt-4 px-4">
                  <Link
                    to="/solicitud"
                    className="block w-full btn-primary text-center"
                  >
                    ¡Solicita tu Plaza!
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
