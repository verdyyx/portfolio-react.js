import { useEffect, useState } from 'react';
import {
  Briefcase,
  FolderGit2,
  Globe,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/portfolioData';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { id: 'home', label: t.navbar.home, icon: Home },
    { id: 'about', label: t.navbar.about, icon: User },
    { id: 'projects', label: t.navbar.projects, icon: FolderGit2 },
    { id: 'contact', label: t.navbar.contact, icon: Mail },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl">
      <nav
        className={`flex items-center justify-between px-4 sm:px-6 py-3 rounded-2xl border transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? 'bg-white/85 dark:bg-slate-900/85 border-slate-200/80 dark:border-slate-800/90 shadow-lg shadow-slate-900/5 dark:shadow-black/30'
            : 'bg-white/70 dark:bg-slate-900/65 border-slate-200/60 dark:border-slate-800/70'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-sky-400 text-white text-sm font-black shadow-sm">
            {profile.initials}
          </span>
          <span className="text-base sm:text-lg">
            {profile.shortName}
            <span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1.5">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activeSection === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-sky-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls: Language, Theme, Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            title="Switch Language (ID / EN)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-primary/50 transition-colors"
          >
            <Globe size={14} className="text-primary dark:text-sky-400" />
            {language.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 hover:border-primary/50 transition-colors"
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} className="text-slate-700" />}
          </button>

          <button
            type="button"
            id="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          id="nav-menu"
          className="md:hidden mt-2 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-xl"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map(({ id, label, icon: Icon }) => {
              const active = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-sky-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="#experience"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Briefcase size={16} />
                {t.about.expTitle}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
