import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';

const photos = [
  { src: '/AboutSampean.png', alt: 'Verdyy' },
  { src: '/Aboutgue.png',    alt: 'Verdy lagi about you' },
  { src: '/verdypristel.png',    alt: 'Verdy lagi pristel' },
];

const INTERVAL_MS = 5000;

const techs = [
  // di atas tangan kiri
  { name: 'JavaScript', src: 'https://cdn.simpleicons.org/javascript/F7DF1E', pos: 'top-[5%] left-[7%]',   dur: '5.5s', delay: '0s'    },
  { name: 'Python',     src: 'https://cdn.simpleicons.org/python/3776AB',     pos: 'top-[0%] left-[18%]',  dur: '6.5s', delay: '-1.2s' },
  { name: 'HTML',       src: 'https://cdn.simpleicons.org/html5/E34F26',      pos: 'top-[4%] left-[29%]',  dur: '5s',   delay: '-2.4s' },
  { name: 'Laragon',    src: 'https://cdn.simpleicons.org/laragon/FF2D20',    pos: 'top-[15%] left-[7%]',  dur: '6.5s', delay: '-1.2s' },
  { name: 'VsCode',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg', pos: 'top-[15%] left-[29%]', dur: '5s',   delay: '-2.4s' },
  { name: 'React',      src: 'https://cdn.simpleicons.org/react/61DAFB',      pos: 'top-[12%] left-[18%]', dur: '6s',   delay: '-3.6s' },
  // di atas tangan kanan
  { name: 'PHP',        src: 'https://cdn.simpleicons.org/php/777BB4',        pos: 'top-[5%] right-[7%]',  dur: '6s',   delay: '-0.6s' },
  { name: 'Vite',       src: 'https://cdn.simpleicons.org/vite/646CFF',       pos: 'top-[0%] right-[18%]', dur: '5.2s', delay: '-3s'   },
  { name: 'Laravel',    src: 'https://cdn.simpleicons.org/laravel/FF2D20',    pos: 'top-[4%] right-[29%]', dur: '6.8s', delay: '-1.8s' },
  { name: 'C++',        src: 'https://cdn.simpleicons.org/c++/00599C',         pos: 'top-[15%] right-[7%]',  dur: '6s', delay: '-0.6s' },
  { name: 'CSS',        src: 'https://cdn.simpleicons.org/css/663399',        pos: 'top-[15%] right-[29%]', dur: '6.8s', delay: '-1.8s' },
  { name: 'Tailwind',   src: 'https://cdn.simpleicons.org/tailwindcss/06B6D4', pos: 'top-[12%] right-[18%]',   dur: '5.5s', delay: '0s' },

  // diatas telapak tangan kiri
  { name: 'Github',      src: 'https://cdn.simpleicons.org/github/181717',      pos: 'top-[30%] left-[23%]',   dur: '5.5s', delay: '0s' },

  // diatas telapak tangan kanan
  { name: 'Claude',       src: 'https://cdn.simpleicons.org/claude/D97757',       pos: 'top-[30%] right-[23%]',  dur: '5.5s', delay: '0s' },
];

export default function FloatingPhoto({ audioSrc = '/audio/whatif.mp3' }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);

  // ganti foto otomatis; timer di-reset tiap kali foto berganti (termasuk klik titik)
  useEffect(() => {
    if (photos.length < 2) return;
    const id = setTimeout(() => {
      setCurrent((i) => (i + 1) % photos.length);
    }, INTERVAL_MS);
    return () => clearTimeout(id);
  }, [current]);

  // ...sisa kode (useEffect audio dan toggle) tidak berubah

  // hentikan lagu kalau komponen ditinggalkan
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio && audio.pause();
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <div className={`relative mx-auto w-full max-w-[500px] px-4 sm:px-0 ${playing ? 'is-playing' : ''}`}>
      <audio ref={audioRef} src={audioSrc} loop preload="none" onEnded={() => setPlaying(false)} />

      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-primary/25 blur-3xl dark:bg-sky-500/20"
      />

     <div className="float-photo relative w-full aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200/70 dark:border-slate-700/70 shadow-2xl">
  {photos.map((p, i) => (
    <img
      key={p.src}
      src={p.src}
      alt={p.alt}
      aria-hidden={i !== current}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
        i === current ? 'opacity-100' : 'opacity-0'
      }`}
    />
  ))}

  {/* titik penanda, bisa diklik untuk loncat ke foto tertentu */}
  <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-1.5">
    {photos.map((p, i) => (
      <button
        key={p.src}
        type="button"
        onClick={() => setCurrent(i)}
        aria-label={`Tampilkan foto ${i + 1}`}
        aria-current={i === current}
        className={`h-2 rounded-full transition-all ${
          i === current ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
        }`}
      />
    ))}
  </div>
</div>

      {techs.map((tech) => (
        <div
          key={tech.name}
          title={tech.name}
          className={`float-chip absolute ${tech.pos} flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur border border-slate-200/80 dark:border-slate-700 shadow-lg`}
          style={{ '--dur': tech.dur, '--delay': tech.delay }}
        >
          <img src={tech.src} alt={tech.name} className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
        </div>
      ))}

      {/* tombol lagu di pojok bawah foto */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Jeda lagu' : 'Putar lagu'}
        aria-pressed={playing}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 text-white text-sm font-semibold backdrop-blur border border-white/15 shadow-lg hover:bg-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
        <Music size={16} />
        <span>{playing ? 'Jeda' : 'Putar lagu'}</span>
      </button>
    </div>
  );
}