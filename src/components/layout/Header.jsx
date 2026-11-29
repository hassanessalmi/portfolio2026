import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Header = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches));

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  const toggleLang = () => i18n.changeLanguage(i18n.language === 'en' ? 'fr' : 'en');

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/cv', label: t('nav.cv') },
    { path: '/certifications', label: t('nav.certifications') },
    { path: '/skills', label: t('nav.skills') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold gradient-text">{t('brand.initials')}</Link>
        <nav className="hidden md:flex gap-6">
          {navItems.map(item => (
            <Link key={item.path} to={item.path} className={`relative font-medium transition-colors duration-200 ${location.pathname === item.path ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200 hover:text-blue-500'}`}>
              {item.label}
              {location.pathname === item.path && <motion.div layoutId="underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </Link>
          ))}
        </nav>
        <div className="flex gap-3">
          <button onClick={toggleLang} className="px-3 py-1 rounded-full bg-gray-200/80 dark:bg-gray-700/80 font-medium text-sm transition hover:bg-blue-100 dark:hover:bg-blue-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" aria-label={t('language.toggle')}>
            {i18n.language.toUpperCase()}
          </button>
          <button onClick={toggleTheme} className="text-xl transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full" aria-label={isDark ? t('theme.light') : t('theme.dark')}>
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
