import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Shield,
  Smartphone,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { SocialIcons } from '../components/SocialIcons';
import { FilledButton, OutlineButton, PillButton } from '../components/Buttons';
import { CornerAccent } from '../components/CornerAccent';
import { FaqSection } from '../components/FaqSection';
import { Newsletter } from '../components/Newsletter';
import { CtaBanner } from '../components/CtaBanner';
import { Leaders } from '../components/Leaders';
import { WhatsAppFab } from '../components/WhatsAppFab';
import { TourControl } from '../components/TourControl';
import { Reveal } from '../components/Reveal';
import { PROJECTS, STATS } from '../lib/data';

const VIDEO_SRC = '/videos/hero.mp4';

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function smoothstep(t: number) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

function rangeOpacity(p: number, a: number, b: number, c: number, d: number) {
  if (p <= a || p >= d) return 0;
  if (p < b) return smoothstep((p - a) / Math.max(0.0001, b - a));
  if (p > c) return smoothstep(1 - (p - c) / Math.max(0.0001, d - c));
  return 1;
}

function paintSection(el: HTMLElement | null, opacity: number) {
  if (!el) return;
  const y = (1 - opacity) * 36;
  el.style.opacity = String(opacity);
  el.style.transform = `translate3d(0, ${y}px, 0)`;
  el.style.pointerEvents = opacity > 0.32 ? 'auto' : 'none';
  el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
}

function lerpKeys(t: number, keys: [number, number][]) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, y0] = keys[i - 1];
      const [t1, y1] = keys[i];
      const u = smoothstep((t - t0) / Math.max(0.0001, t1 - t0));
      return y0 + (y1 - y0) * u;
    }
  }
  return keys[keys.length - 1][1];
}

function applyScroll(y: number) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(y, { immediate: true });
    return;
  }
  window.scrollTo(0, y);
}

const REST_MS = 16000;

export function Home() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const s1Ref = useRef<HTMLElement>(null);
  const s2Ref = useRef<HTMLElement>(null);
  const s3Ref = useRef<HTMLElement>(null);
  const [tourOn, setTourOn] = useState(false);
  const tourOnRef = useRef(false);
  const stopTourRef = useRef<() => void>(() => {});

  const setTour = useCallback((on: boolean) => {
    tourOnRef.current = on;
    setTourOn(on);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = false;
    video.playsInline = true;
    video.preload = 'auto';
    video.playbackRate = 1;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');

    const freezeLastFrame = () => {
      video.pause();
      if (video.duration && Number.isFinite(video.duration)) {
        try {
          video.currentTime = Math.max(0, video.duration - 0.04);
        } catch {
          /* ignore */
        }
      }
    };

    const unlock = () => {
      if (video.ended) return;
      const p = video.play();
      if (p) p.catch(() => {});
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = reduceMotion ? 1 : 0.1;

    let target = 0;
    let current = 0;
    let raf = 0;
    let running = true;
    let tourRaf = 0;
    let restStart = 0;
    let phase: 'video' | 'rest' = 'video';
    let ignoreUntil = 0;

    const maxY = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const stageEnd = () => Math.max(1, stage.offsetHeight - window.innerHeight);

    const videoProgress = () => {
      const d = video.duration;
      if (video.ended) return 1;
      if (!d || !Number.isFinite(d) || d <= 0) return 0;
      return clamp(video.currentTime / d);
    };

    const read = () => {
      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      target = clamp(-stage.getBoundingClientRect().top / total);
    };

    const tick = () => {
      if (!running) return;
      read();
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.0002) current = target;

      paintSection(s1Ref.current, rangeOpacity(current, -0.04, 0, 0.26, 0.38));
      paintSection(s2Ref.current, rangeOpacity(current, 0.26, 0.38, 0.58, 0.7));
      paintSection(s3Ref.current, rangeOpacity(current, 0.58, 0.7, 0.94, 1.04));

      raf = requestAnimationFrame(tick);
    };

    const restY = (u: number) => {
      const end = stageEnd();
      const max = maxY();
      const rest = Math.max(0, max - end);
      return end + rest * lerpKeys(clamp(u), [
        [0, 0],
        [0.08, 0.12],
        [0.32, 0.38],
        [0.54, 0.58],
        [0.76, 0.8],
        [1, 1],
      ]);
    };

    const beginRest = () => {
      if (phase === 'rest') return;
      phase = 'rest';
      freezeLastFrame();
      restStart = performance.now();
      applyScroll(stageEnd());
    };

    const stopTour = (pauseVideo = true) => {
      if (!tourOnRef.current) return;
      cancelAnimationFrame(tourRaf);
      tourRaf = 0;
      setTour(false);
      ignoreUntil = performance.now() + 180;
      if (pauseVideo && !video.ended) video.pause();
    };

    const runTour = () => {
      if (!running || !tourOnRef.current) return;

      if (phase === 'video') {
        const p = videoProgress();
        applyScroll(stageEnd() * p);
        if (p >= 0.995 || video.ended) {
          beginRest();
        }
      } else {
        const u = clamp((performance.now() - restStart) / REST_MS);
        applyScroll(restY(u));
        if (u >= 1) {
          applyScroll(maxY());
          freezeLastFrame();
          setTour(false);
          tourRaf = 0;
          return;
        }
      }

      tourRaf = requestAnimationFrame(runTour);
    };

    const startTour = () => {
      if (reduceMotion) return;
      cancelAnimationFrame(tourRaf);
      setTour(true);
      ignoreUntil = performance.now() + 420;
      phase = 'video';
      restStart = 0;
      applyScroll(0);
      try {
        video.currentTime = 0;
      } catch {
        /* ignore */
      }
      video.loop = false;
      void video.play().catch(() => {});
      tourRaf = requestAnimationFrame(runTour);
    };

    stopTourRef.current = () => {
      if (tourOnRef.current) stopTour();
      else startTour();
    };

    const onUser = () => {
      if (performance.now() < ignoreUntil) return;
      stopTour();
    };

    const onEnded = () => {
      if (tourOnRef.current) beginRest();
      else freezeLastFrame();
    };

    video.addEventListener('ended', onEnded);
    window.addEventListener('wheel', onUser, { passive: true });
    window.addEventListener('touchstart', onUser, { passive: true });
    window.addEventListener('keydown', onUser);

    read();
    current = target;
    paintSection(s1Ref.current, 1);
    paintSection(s2Ref.current, 0);
    paintSection(s3Ref.current, 0);
    raf = requestAnimationFrame(tick);

    const boot = window.setTimeout(() => {
      if (!reduceMotion) startTour();
    }, 400);

    return () => {
      running = false;
      window.clearTimeout(boot);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(tourRaf);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('wheel', onUser);
      window.removeEventListener('touchstart', onUser);
      window.removeEventListener('keydown', onUser);
      video.removeEventListener('ended', onEnded);
    };
  }, [setTour]);

  return (
    <div className="bg-ink text-white">
      <Navbar />

      <div ref={stageRef} className="relative h-[320vh] md:h-[360vh]">
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <video
            ref={videoRef}
            className="home-video absolute inset-0 h-full w-full object-cover"
            src={VIDEO_SRC}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
          />

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_40%,transparent_0%,rgba(2,6,23,0.22)_52%,rgba(2,6,23,0.72)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020617]/78 via-[#020617]/28 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020617]/62 via-transparent to-[#020617]/40" />

          <div className="relative z-10 h-full">
            <section
              ref={s1Ref}
              className="home-panel absolute inset-0 px-4 sm:px-6 lg:px-10 pt-[92px] md:pt-[108px] pb-8"
            >
              <HeroSection />
            </section>

            <section
              ref={s2Ref}
              className="home-panel absolute inset-0 px-4 sm:px-6 lg:px-10 pt-[92px] md:pt-[108px] pb-8"
              style={{ opacity: 0, visibility: 'hidden' }}
            >
              <SolutionsSection />
            </section>

            <section
              ref={s3Ref}
              className="home-panel absolute inset-0 px-4 sm:px-6 lg:px-10 pt-[92px] md:pt-[108px] pb-8"
              style={{ opacity: 0, visibility: 'hidden' }}
            >
              <TechSection />
            </section>
          </div>
        </div>
      </div>

      <section className="relative bg-[#020617] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.32em] uppercase text-cyan">Selected Work</p>
            <h2 className="mt-3 font-display text-[40px] md:text-[64px] font-extrabold uppercase leading-[0.9] max-w-3xl">
              Signals from
              <br />
              <span className="text-cyan">the lab</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROJECTS.slice(0, 3).map((project, i) => (
              <Reveal key={project.id} delay={i * 0.08}>
                <Link to="/portfolio" className="group block glass overflow-hidden rounded-xl">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 text-[10px] tracking-[0.2em] uppercase text-cyan">
                      {project.tag}
                    </span>
                  </div>
                  <div className="p-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[26px] font-bold uppercase leading-none">{project.title}</h3>
                      <p className="mt-2 text-[13px] text-white/60">{project.summary}</p>
                    </div>
                    <span className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan text-cyan group-hover:bg-cyan group-hover:text-[#03141a] transition-colors">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Leaders compact />
      <FaqSection />
      <Newsletter />
      <CtaBanner />
      <Footer />
      <TourControl active={tourOn} onToggle={() => stopTourRef.current()} />
      <WhatsAppFab />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="mx-auto flex h-full max-w-[1440px] flex-col">
      <div className="flex items-center gap-3 mb-5 md:mb-8">
        <span className="h-2 w-2 bg-cyan shrink-0" />
        <div className="flex items-center gap-5 md:gap-8 overflow-x-auto no-scrollbar text-[10.5px] md:text-[12px] tracking-[0.22em] uppercase text-white/75">
          <span className="subnav-item">SERVICES</span>
          <span className="subnav-item">SOLUTIONS</span>
          <span className="subnav-item">PORTFOLIO</span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end lg:items-center pb-4">
        <div>
          <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.015em] text-[38px] xs:text-[46px] sm:text-[64px] md:text-[78px] xl:text-[92px]">
            <span className="block text-white">WE BUILD</span>
            <span className="block text-cyan">DIGITAL SOLUTIONS</span>
            <span className="block text-white">THAT DRIVE GROWTH</span>
          </h1>
          <div className="mt-5 h-[2px] w-[52px] bg-cyan pulse-line" />
          <p className="mt-5 max-w-[430px] text-[14px] md:text-[15.5px] leading-relaxed text-white/78">
            We are a technology partner for startups and businesses, delivering innovative solutions that create real
            impact.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <FilledButton to="/services" arrow>
              EXPLORE SERVICES
            </FilledButton>
            <OutlineButton to="/portfolio">VIEW WORK</OutlineButton>
          </div>
          <SocialIcons className="mt-8" />
        </div>

        <div className="hidden lg:flex justify-end self-end pb-6">
          <div className="w-[360px] xl:w-[400px]">
            <div className="mb-3 flex items-center justify-between px-2 text-[11px] tracking-[0.28em] uppercase text-white/70">
              <span>INNOVATE</span>
              <span className="text-cyan">•</span>
              <span>BUILD</span>
              <span className="text-cyan">•</span>
              <span>SCALE</span>
            </div>
            <div className="glass rounded-sm px-2 py-4 flex divide-x divide-white/15">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex-1 px-4 text-center">
                  <div className="font-display text-[34px] xl:text-[38px] font-bold leading-none text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[11.5px] text-white/65">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden glass rounded-sm px-2 py-3 flex divide-x divide-white/15 mb-10">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex-1 px-2 text-center">
            <div className="font-display text-[22px] font-bold leading-none">{stat.value}</div>
            <div className="mt-1 text-[10px] text-white/65">{stat.label}</div>
          </div>
        ))}
      </div>

      <CornerAccent className="absolute right-4 bottom-5 md:right-8 md:bottom-8" />
    </div>
  );
}

function SolutionsSection() {
  const items = [
    {
      icon: Code2,
      title: 'Web Development',
      body: 'Modern, responsive & high-performance websites that convert.',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      body: 'Custom mobile apps for iOS & Android that users love.',
    },
    {
      icon: Brain,
      title: 'AI & Automation',
      body: 'Intelligent automation and AI solutions to streamline and scale.',
    },
    {
      icon: BarChart3,
      title: 'Digital Marketing',
      body: 'Data-driven strategies to grow your brand and reach.',
    },
  ];

  return (
    <div className="mx-auto flex h-full max-w-[1440px] flex-col">
      <div className="flex items-center justify-between gap-4 mb-5 md:mb-8">
        <div className="flex items-center min-w-0">
          <span className="mr-3 hidden sm:inline-block h-10 w-2.5 bg-cyan shrink-0" />
          <div className="flex items-center gap-4 md:gap-7 overflow-x-auto no-scrollbar text-[10.5px] md:text-[12px] tracking-[0.18em] uppercase text-white/75">
            <span className="subnav-item">WEB DEVELOPMENT</span>
            <span className="subnav-item">MOBILE APPS</span>
            <span className="subnav-item">AI & AUTOMATION</span>
            <span className="subnav-item">DIGITAL MARKETING</span>
          </div>
        </div>
        <PillButton to="/solutions" arrow className="hidden md:inline-flex shrink-0">
          EXPLORE SOLUTIONS
        </PillButton>
      </div>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5 lg:gap-10 items-center pb-8 overflow-hidden">
        <div>
          <h2 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.015em] text-[40px] sm:text-[68px] md:text-[80px] xl:text-[92px]">
            <span className="block text-white">BUILD.</span>
            <span className="block text-cyan">SMART.</span>
            <span className="block text-white">SCALE.</span>
            <span className="block text-cyan">WITH KADS LABS.</span>
          </h2>
          <div className="mt-4 md:mt-5 h-[2px] w-[52px] bg-cyan pulse-line" />
          <p className="mt-4 md:mt-5 max-w-[430px] text-[13px] md:text-[15.5px] leading-relaxed text-white/78">
            End-to-end digital solutions to help your business grow, adapt, and lead in the digital era.
          </p>
          <div className="mt-5 md:mt-7 flex flex-wrap items-center gap-3">
            <FilledButton to="/contact" arrow>
              START A PROJECT
            </FilledButton>
            <OutlineButton to="/portfolio">OUR WORK</OutlineButton>
          </div>
          <SocialIcons className="mt-6 hidden sm:flex" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-5 lg:pl-6">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-3 md:gap-4">
              <div className="mt-0.5 inline-flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md border border-cyan/70 text-cyan bg-black/20">
                <item.icon size={18} strokeWidth={1.7} />
              </div>
              <div>
                <h3 className="text-[14px] md:text-[17px] font-semibold text-white">{item.title}</h3>
                <p className="mt-0.5 md:mt-1 text-[12px] md:text-[14px] leading-relaxed text-white/65 max-w-sm">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CornerAccent className="absolute right-4 bottom-5 md:right-8 md:bottom-8" />
    </div>
  );
}

function TechSection() {
  const items = [
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      body: 'Scalable, secure, and reliable cloud infrastructure.',
    },
    {
      icon: Cpu,
      title: 'AI & Data',
      body: 'Turn data into insights and accelerate innovation with AI.',
    },
    {
      icon: Shield,
      title: 'Cyber Security',
      body: 'Protect your business with advanced security solutions.',
    },
    {
      icon: UserRound,
      title: 'IT Consulting',
      body: 'Strategic guidance to help you grow and transform.',
    },
  ];

  return (
    <div className="mx-auto flex h-full max-w-[1440px] flex-col">
      <div className="flex items-center justify-between gap-4 mb-5 md:mb-8">
        <div className="flex items-center min-w-0">
          <span className="mr-3 hidden sm:inline-block h-10 w-2.5 bg-cyan shrink-0" />
          <div className="flex items-center gap-4 md:gap-7 overflow-x-auto no-scrollbar text-[10.5px] md:text-[12px] tracking-[0.18em] uppercase text-white/75">
            <span className="subnav-item">CLOUD SOLUTIONS</span>
            <span className="subnav-item">AI & DATA</span>
            <span className="subnav-item">CYBER SECURITY</span>
            <span className="subnav-item">CONSULTING</span>
            <span className="subnav-item">TECHNOLOGY</span>
          </div>
        </div>
        <PillButton to="/solutions" arrow className="hidden md:inline-flex shrink-0">
          DISCOVER TECHNOLOGY
        </PillButton>
      </div>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5 lg:gap-10 items-center pb-8 overflow-hidden">
        <div>
          <h2 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.015em] text-[38px] sm:text-[64px] md:text-[76px] xl:text-[88px]">
            <span className="block text-white">TECHNOLOGY</span>
            <span className="block text-white">THAT POWERS</span>
            <span className="block text-cyan">TOMORROW</span>
          </h2>
          <div className="mt-4 md:mt-5 h-[2px] w-[52px] bg-cyan pulse-line" />
          <p className="mt-4 md:mt-5 max-w-[430px] text-[13px] md:text-[15.5px] leading-relaxed text-white/78">
            Leveraging the power of Cloud, AI, and emerging technologies to build future-ready solutions.
          </p>
          <div className="mt-5 md:mt-7 flex flex-wrap items-center gap-3">
            <FilledButton to="/solutions" arrow>
              EXPLORE SOLUTIONS
            </FilledButton>
            <OutlineButton to="/company">LEARN MORE</OutlineButton>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-5 lg:pl-6">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-3 md:gap-4">
              <div className="mt-0.5 inline-flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md border border-cyan/70 text-cyan bg-black/20">
                <item.icon size={18} strokeWidth={1.7} />
              </div>
              <div>
                <h3 className="text-[14px] md:text-[17px] font-semibold text-white">{item.title}</h3>
                <p className="mt-0.5 md:mt-1 text-[12px] md:text-[14px] leading-relaxed text-white/65 max-w-sm">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CornerAccent className="absolute right-4 bottom-5 md:right-8 md:bottom-8" />
    </div>
  );
}
