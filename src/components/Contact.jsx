import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const { language, t } = useLanguage();
  const [ref, visible] = useReveal();
  const [form, setForm] = useState({
    user_name: '',
    user_email: '',
    user_subject: '',
    user_message: '',
  });
  const [sent, setSent] = useState(false);

  const locationText =
    language === 'id' ? profile.locationId : profile.locationEn;

  const infoItems = [
    {
      icon: Mail,
      label: t.contact.emailLabel,
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: MapPin,
      label: t.contact.locationLabel,
      value: locationText,
      href: null,
    },
    {
      icon: Clock,
      label: t.contact.availabilityLabel,
      value: t.contact.responseTime,
      href: null,
    },
  ];

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);

    const subject = encodeURIComponent(
      form.user_subject || `Portfolio Inquiry from ${form.user_name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.user_name}\nEmail: ${form.user_email}\n\n${form.user_message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setForm({
      user_name: '',
      user_email: '',
      user_subject: '',
      user_message: '',
    });
  };

  return (
    <section id="contact" className="pt-20 pb-28">
      <div
        ref={ref}
        className={`container max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 xl:px-12 reveal-up ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col items-center mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20">
            <Mail size={14} />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t.contact.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Left: Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-lg shadow-slate-900/5 dark:shadow-black/20">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {t.contact.infoTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.contact.infoDesc}
              </p>

              <div className="mt-6 space-y-4">
                {infoItems.map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary dark:text-sky-400 shrink-0">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-semibold text-slate-900 dark:text-white hover:text-primary dark:hover:text-sky-400 break-all"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Buttons */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-primary hover:text-white transition-colors"
                >
                  <Github size={18} />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-primary hover:text-white transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-primary hover:text-white transition-colors"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-lg shadow-slate-900/5 dark:shadow-black/20 space-y-5"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {t.contact.formTitle}
              </h3>

              {sent && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{t.contact.successMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    value={form.user_name}
                    onChange={handleChange}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="user_email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                  >
                    {t.contact.emailInputLabel}
                  </label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    required
                    value={form.user_email}
                    onChange={handleChange}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="user_subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                >
                  {t.contact.subjectLabel}
                </label>
                <input
                  id="user_subject"
                  name="user_subject"
                  type="text"
                  required
                  value={form.user_subject}
                  onChange={handleChange}
                  placeholder={t.contact.subjectPlaceholder}
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="user_message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="user_message"
                  name="user_message"
                  rows={4}
                  required
                  value={form.user_message}
                  onChange={handleChange}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-blue-600 shadow-lg shadow-primary/25 transition-all"
              >
                <Send size={16} />
                {t.contact.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
