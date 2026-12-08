import { lazy, Suspense } from 'react';
import { ArrowDownRight, Download, Github, Instagram, Linkedin, Loader2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/portfolioData';
import Typewriter from './Typewriter';

const LanyardCard3D = lazy(() => import('./LanyardCard3D'));

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen pt-24 sm:pt-28 lg:pt-24 pb-14 lg:pb-20 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle hero radial wash */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="container max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col-reverse items-center justify-between w-full gap-8 lg:flex-row lg:gap-12 xl:gap-16">
          {/* Left Content */}
          <div className="flex flex-col justify-center w-full px-1 sm:px-2 md:items-center md:text-center lg:items-start lg:text-left lg:w-1/2 animate-fade-in-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 text-xs font-semibold rounded-full bg-primary/10 dark:bg-primary/15 text-primary dark:text-sky-400 border border-primary/20 w-fit md:mx-auto lg:mx-0">
              <Sparkles size={14} />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-primary dark:text-sky-400">
              {t.hero.greeting}
              <span className="block mt-1.5 text-3xl sm:text-4xl md:text-5xl xl:text-[54px] font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
                {profile.fullName}
              </span>
            </h1>

            <h2 className="mt-3 mb-4 text-lg sm:text-2xl lg:text-[26px] font-semibold text-slate-700 dark:text-slate-200 min-h-[38px]">
              <Typewriter words={t.hero.roleWords} />
            </h2>

            <p className="mt-1 mb-7 text-sm sm:text-base font-medium leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl md:mx-auto lg:mx-0">
              {t.hero.welcome}{' '}
              <span className="font-bold text-slate-900 dark:text-white">
                {t.hero.website}
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 md:justify-center lg:justify-start">
              <a
                href={profile.cvUrl}
                download={profile.cvUrl?.endsWith('.pdf') ? true : undefined}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-blue-600 shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all"
              >
                <Download size={17} />
                {t.hero.downloadCv}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary/60 dark:hover:border-sky-400/60 hover:-translate-y-0.5 transition-all"
              >
                {t.hero.contactMe}
                <ArrowDownRight size={17} className="text-primary dark:text-sky-400" />
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-8 md:justify-center lg:justify-start">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-sky-400 hover:border-primary/40 transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-sky-400 hover:border-primary/40 transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-sky-400 hover:border-primary/40 transition-all"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Right Content: Interactive 3D Lanyard ID Card */}
          <Suspense
            fallback={
              <div className="flex flex-col items-center justify-center w-full lg:w-1/2 h-[460px] sm:h-[540px]">
                <div className="flex flex-col items-center justify-center w-72 h-[420px] rounded-3xl bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                  <Loader2 size={28} className="text-primary animate-spin" />
                  <span className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Loading 3D Card...
                  </span>
                </div>
              </div>
            }
          >
            <LanyardCard3D />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
