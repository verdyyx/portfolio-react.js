import { Github, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/portfolioData';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="w-full py-7 bg-black border-t border-zinc-800/80 text-zinc-400">
      <div className="container max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-medium sm:text-sm text-zinc-400">
              {t.footer.createdBy}
            </span>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-700/80 shadow-inner">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black">
                {profile.initials}
              </span>
              <span className="text-xs font-bold tracking-tight text-white sm:text-sm">
                {t.footer.brandName}
              </span>
              <span className="w-[1px] h-3.5 bg-zinc-700 mx-0.5" />
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <Instagram size={14} />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <Linkedin size={14} />
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <Github size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="text-xs text-center sm:text-right text-zinc-500">
            <p>
              &copy; {year} {profile.shortName}. {t.footer.rights}
            </p>
            <p className="mt-0.5 text-[11px] text-zinc-600">{t.footer.builtWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
