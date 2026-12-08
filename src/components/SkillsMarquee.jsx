import { Cpu } from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGithub,
  SiJavascript,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { useLanguage } from '../context/LanguageContext';
import { skillsRow1, skillsRow2 } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const techIcons = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  vite: SiVite,
  threejs: SiThreedotjs,
  figma: SiFigma,
  nodejs: SiNodedotjs,
  express: SiExpress,
  laravel: SiLaravel,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  aws: FaAws,
  docker: SiDocker,
  github: SiGithub,
};

function SkillPill({ item }) {
  const IconComponent = techIcons[item.icon];

  return (
    <div className="flex items-center gap-3 px-5 py-3 mx-2 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-primary/50 transition-colors shrink-0">
      <span
        className={`flex items-center justify-center w-9 h-9 rounded-xl border ${
          item.darkSurface
            ? 'bg-slate-900 border-slate-800'
            : 'bg-slate-100/90 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700/60'
        }`}
      >
        {IconComponent ? (
          <IconComponent
            size={20}
            aria-hidden="true"
            className={item.monochrome ? 'text-slate-900 dark:text-white' : ''}
            style={item.monochrome ? undefined : { color: item.color }}
          />
        ) : (
          <span className="text-xs font-extrabold">{item.name.slice(0, 2)}</span>
        )}
      </span>
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, reverse = false, duration = 28 }) {
  return (
    <div className="relative flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max hover:[animation-play-state:paused] ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
        style={{ '--duration': `${duration}s` }}
      >
        {items.map((item, idx) => (
          <SkillPill key={`a-${idx}-${item.name}`} item={item} />
        ))}
        {items.map((item, idx) => (
          <SkillPill key={`b-${idx}-${item.name}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function SkillsMarquee() {
  const { t } = useLanguage();
  const [ref, visible] = useReveal();

  return (
    <div
      id="tools"
      ref={ref}
      className={`w-full mt-20 lg:mt-24 reveal-up ${visible ? 'is-visible' : ''}`}
    >
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20">
          <Cpu size={14} />
          <span>{t.tools.badge}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {t.tools.title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {t.tools.subtitle}
        </p>
      </div>

      <div className="space-y-3">
        <MarqueeRow items={skillsRow1} duration={26} />
        <MarqueeRow items={skillsRow2} reverse duration={30} />
      </div>
    </div>
  );
}
