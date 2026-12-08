import { Award, Briefcase, GraduationCap, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import SkillsMarquee from './SkillsMarquee';
import Certificates from './Certificates';
import FloatingPhoto from './FloatingPhoto';

const timelineIcons = {
  work: {
    icon: Briefcase,
    style:
      'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
  },
  cert: {
    icon: Award,
    style:
      'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  },
  edu: {
    icon: GraduationCap,
    style:
      'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
};

export default function About() {
  const { t } = useLanguage();
  const [aboutRef, aboutVisible] = useReveal();
  const [expRef, expVisible] = useReveal();

  return (
    <section id="about" className="pt-24 pb-16 lg:pt-28 lg:pb-24">
      <div className="container max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 xl:px-12">
        {/* About Header + Card */}
        <div
          ref={aboutRef}
          className={`reveal-up ${aboutVisible ? 'is-visible' : ''}`}
        >
          <div className="flex flex-col items-center mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20">
              <User size={14} />
              <span>{t.about.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t.about.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.about.subtitle}
            </p>
          </div>

         <div className="grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-900/5 dark:shadow-black/20">
        {/* Foto: lebar 500px di layar besar */}
        
        <FloatingPhoto src="/AboutSampean.png" alt="Muhammad Vierdian Aguina" />
        {/* Teks + angka: otomatis bergeser ke kanan karena ada foto di kiri */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.about.heading}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.about.bio1}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.about.bio2}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {t.about.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 text-center hover:border-primary/40 transition-colors"
              >
                <p className="text-xl lg:text-2xl font-extrabold text-primary dark:text-sky-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
        </div>

        {/* Experience & Education Timeline */}
        <div
          id="experience"
          ref={expRef}
          className={`w-full max-w-5xl xl:max-w-6xl mx-auto mt-20 lg:mt-24 reveal-up ${
            expVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex items-center gap-3.5 mb-12">
            <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-sky-400">
              <Briefcase size={22} />
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {t.about.expTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t.about.expSubtitle}
              </p>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
            {t.about.timeline.map((item) => {
              const cfg = timelineIcons[item.type] || timelineIcons.work;
              const Icon = cfg.icon;
              return (
                <div key={item.id} className="relative">
                  <span
                    className={`absolute -left-[37px] sm:-left-[45px] top-1 flex items-center justify-center w-8 h-8 rounded-xl border ${cfg.style}`}
                  >
                    <Icon size={15} />
                  </span>

                  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 hover:border-primary/40 transition-all shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {item.role}
                      </h4>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary dark:text-sky-400">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                      {item.institution}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack Marquee */}
        <SkillsMarquee />

        {/* Certificates Section */}
        <Certificates />
      </div>
    </section>
  );
}
