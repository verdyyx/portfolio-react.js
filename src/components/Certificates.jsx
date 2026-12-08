import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificatesData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Certificates() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [ref, visible] = useReveal();

  const filters = [
    { id: 'all', label: t.certificates.filterAll },
    { id: 'dicoding', label: t.certificates.filterDicoding },
    { id: 'other', label: t.certificates.filterOther },
  ];

  const filtered =
    filter === 'all'
      ? certificatesData
      : filter === 'dicoding'
      ? certificatesData.filter((c) => c.category === 'Dicoding')
      : certificatesData.filter((c) => c.category !== 'Dicoding');

  const limit = 6;
  const displayed = showAll ? filtered : filtered.slice(0, limit);
  const hasMore = filtered.length > limit;

  const handleFilterChange = (id) => {
    setFilter(id);
    setShowAll(false);
  };

  return (
    <div
      id="certificates"
      ref={ref}
      className={`w-full mt-20 lg:mt-24 reveal-up ${visible ? 'is-visible' : ''}`}
    >
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20">
          <Award size={14} />
          <span>{t.certificates.badge}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {t.certificates.title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {t.certificates.subtitle}
        </p>

        {/* Filter Buttons */}
        {certificatesData.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-7">
            {filters.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleFilterChange(btn.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  filter === btn.id
                    ? 'bg-primary text-white shadow-md shadow-primary/25'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-primary/40'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Certificates Grid or Empty State */}
      {displayed.length === 0 ? (
        <div className="max-w-xl mx-auto p-10 rounded-3xl bg-white dark:bg-slate-900/80 border border-dashed border-slate-300 dark:border-slate-700 text-center shadow-sm">
          <div className="mx-auto mb-4 flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary dark:text-sky-400">
            <Award size={26} />
          </div>
          <p className="text-base sm:text-lg font-semibold text-slate-700 dark:text-slate-200">
            {t.certificates.emptyMessage}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              {/* Visual Certificate Banner */}
              <div
                className={`relative h-36 p-5 bg-gradient-to-br ${cert.accent} flex flex-col justify-between text-white overflow-hidden`}
              >
                <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/15 blur-xl" />
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider">
                    {cert.category}
                  </span>
                  <ShieldCheck size={20} className="text-white/90" />
                </div>
                <div>
                  <p className="text-xs font-medium text-white/80">{cert.issuer}</p>
                  <p className="text-xs font-mono text-white/75">{cert.date}</p>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="p-5">
                <h4 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-sky-400 transition-colors line-clamp-2 min-h-[48px]">
                  {cert.title}
                </h4>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    {cert.credentialId}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-primary dark:text-sky-400">
                    {t.certificates.verify}
                    <ExternalLink size={13} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Show More / Less */}
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all shadow-sm"
          >
            {showAll ? (
              <>
                {t.certificates.showLess}
                <ChevronUp size={16} />
              </>
            ) : (
              <>
                {t.certificates.showMore} ({filtered.length})
                <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`p-6 bg-gradient-to-br ${selectedCert.accent} text-white`}>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/25 hover:bg-black/40 text-white transition-colors"
              >
                <X size={18} />
              </button>
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase mb-3">
                {selectedCert.category}
              </span>
              <h4 className="text-xl font-extrabold leading-snug">
                {selectedCert.title}
              </h4>
              <p className="mt-1 text-sm text-white/85">
                {selectedCert.issuer} • {selectedCert.date}
              </p>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                  {t.certificates.credentialPrefix}
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {selectedCert.credentialId}
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-blue-600 transition-colors"
                >
                  {t.certificates.verify}
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
