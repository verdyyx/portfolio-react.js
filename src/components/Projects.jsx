import { useState } from 'react';
import { Code2, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Projects() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [ref, visible] = useReveal();

  const filters = [
    { id: 'all', label: t.projects.filterAll },
    { id: 'website', label: t.projects.filterWebsite },
    { id: 'web app', label: t.projects.filterWebApp },
  ];

  const filteredProjects =
    filter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category.toLowerCase() === filter);

  return (
    <section id="projects" className="pt-24 pb-24">
      <div
        ref={ref}
        className={`container max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 xl:px-12 reveal-up ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20">
            <FolderGit2 size={14} />
            <span>{t.projects.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t.projects.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.projects.subtitle}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-7">
            {filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  filter === tab.id
                    ? 'bg-primary text-white shadow-md shadow-primary/25'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-primary/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="max-w-xl mx-auto p-10 rounded-3xl bg-white dark:bg-slate-900/80 border border-dashed border-slate-300 dark:border-slate-700 text-center shadow-sm">
            <div className="mx-auto mb-3 flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary dark:text-sky-400">
              <FolderGit2 size={22} />
            </div>
            <p className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
              {t.projects.emptyCategory}
            </p>
          </div>
        ) : (
        <div
          className={
            filteredProjects.length === 1
              ? 'grid grid-cols-1 max-w-xl mx-auto gap-7'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
          }
        >
          {filteredProjects.map((project) => {
            const desc =
              language === 'id' ? project.descriptionId : project.descriptionEn;
            return (
              <article
                key={project.id}
                className="group flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 hover:border-primary/50 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Preview Artwork */}
                <div
                  className={`relative ${
                    project.image ? 'h-56 sm:h-64' : 'h-48'
                  } p-5 bg-gradient-to-br ${project.gradient} overflow-hidden flex flex-col justify-between`}
                >
                  {project.image && (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/35 pointer-events-none" />
                    </>
                  )}

                  <div className="flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-bold text-white uppercase tracking-wider border border-white/15">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-semibold text-white border border-white/15">
                        ★ {t.projects.featured}
                      </span>
                    )}
                  </div>

                  {/* Mini UI Browser Mockup (fallback when no image) */}
                  {!project.image && (
                    <div className="relative mt-4 mx-auto w-[90%] h-24 rounded-t-xl bg-slate-950/75 border border-white/20 backdrop-blur-md p-3 transform group-hover:scale-105 transition-transform duration-300">
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-2 w-2/3 rounded bg-white/30" />
                        <div className="h-2 w-1/2 rounded bg-white/15" />
                        <div className="flex gap-2 pt-1">
                          <div className="h-5 w-14 rounded bg-sky-400/50" />
                          <div className="h-5 w-14 rounded bg-white/15" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex-1 flex flex-col p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                      >
                        <Layers size={11} className="text-primary dark:text-sky-400" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <a
                      href={project.demoUrl}
                      target={project.demoUrl === '#' ? undefined : '_blank'}
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-blue-600 transition-colors"
                    >
                      <ExternalLink size={14} />
                      {t.projects.liveDemo}
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Code2 size={14} />
                      {t.projects.sourceCode}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
}
