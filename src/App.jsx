import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronDown,
  Clock,
  Code2,
  ContactRound,
  Download,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Rocket,
  TerminalSquare,
  WandSparkles,
  X
} from 'lucide-react';

const profile = {
  name: 'Ardjun Debi-Tewarie',
  location: 'The Hague, Netherlands',
  role: 'Applied Data Science & Artificial Intelligence student',
  email: 'ardjundebitewarie@outlook.com',
  phone: '+31 6 14542308',
  github: 'https://github.com/Ardjun6',
  linkedin: 'https://www.linkedin.com/in/ardjun-debi-tewarie-05340b2a9/',
  site: 'https://ardjun6.nl',
  cv: '/downloads/Ardjun-Debi-Tewarie-CV.pdf',
  headshot: '/images/ardjun-headshot.png',
  summary:
    'I currently study Applied Data Science & Artificial Intelligence at Haagse Hogeschool. My Software Development background still matters: I like to understand the demands first, then translate the wishes into practical, useful fixes.'
};

const modes = [
  {
    id: 'weird',
    label: 'Weird',
    title: 'Stay weird',
    detail: 'An exotic kinetic interface for people who like unusual portfolios.',
    icon: WandSparkles
  },
  {
    id: 'normal',
    label: 'Normal',
    title: 'Clean profile scan',
    detail: 'Straight to study, skills, projects, links, and contact.',
    icon: BriefcaseBusiness
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Selected work',
    detail: 'ReplicaMD, btm.carcrew.eu, Ardjun6.nl, and GitHub work.',
    icon: Rocket
  },
  {
    id: 'recruiter',
    label: 'Profile',
    title: 'Why contact me',
    detail: 'Study direction, proof of work, and fast contact routes.',
    icon: BadgeCheck
  }
];

const projects = [
  {
    name: 'ReplicaMD',
    url: 'https://replicamd.nl',
    code: 'Markdown-first notes product',
    stack: ['React', 'Next.js style UX', 'Markdown', 'Product design'],
    logo: 'replica',
    status: 'building',
    description:
      'A clean writing space for connected plain Markdown notes. Built as a product-style web app with an emphasis on clarity, speed, and creator workflow.'
  },
  {
    name: 'btm.carcrew.eu',
    url: 'https://btmcarcrew.eu',
    code: 'Car community platform',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Community UX'],
    logo: 'btm',
    description:
      'A car enthusiast community site for events, crew identity, and automotive culture. The live site uses a branded loading experience, video-led homepage, and clear routes into events and community pages.'
  },
  {
    name: 'Ardjun6.nl',
    url: 'https://ardjun6.nl',
    code: 'Personal portfolio',
    stack: ['Next.js', 'React', 'Docker', 'Tailwind CSS'],
    logo: 'adt',
    status: 'building',
    description:
      'The original public portfolio with background, education, skills, shipped work, and contact details for freelance and collaboration opportunities.'
  },
  {
    name: 'GitHub: Ardjun6',
    url: 'https://github.com/Ardjun6',
    code: '24 public repositories',
    stack: ['Python', 'PHP', 'JavaScript', 'Jupyter Notebook'],
    logo: 'gh',
    description:
      'Public proof of work, including scrapers, agenda/admin work, school data lab projects, and experiments across Python and web development.'
  }
];

const skills = [
  ['Data & AI', 'Python', 'NumPy', 'Pandas', 'Scikit-learn', 'PyTorch', 'Matplotlib'],
  ['Analysis', 'Requirements thinking', 'Problem framing', 'Data questions', 'Research mindset'],
  ['Development', 'React', 'Next.js', 'JavaScript', 'PHP', 'MySQL', 'WordPress', 'Docker'],
  ['Workflow', 'Git', 'GitHub Actions', 'Documentation', 'Communication', 'Project ownership']
];

const education = [
  ['Current', 'Applied Data Science & Artificial Intelligence', 'Haagse Hogeschool'],
  ['2022-2025', 'Software Development - MBO', 'Grafisch Lyceum Rotterdam'],
  ['2024', 'ICT intern', 'Buro CITE and Korenhof en Partners']
];

const quickFacts = [
  { icon: MapPin, label: 'The Hague, NL', detail: 'Open to remote and hybrid' },
  { icon: GraduationCap, label: 'Haagse Hogeschool', detail: 'Applied Data Science & AI' },
  { icon: BriefcaseBusiness, label: 'Requirements first', detail: 'Demands before wishes' },
  { icon: Clock, label: 'Software background', detail: 'Grafisch Lyceum Rotterdam' }
];

const modeSections = {
  weird: 'home',
  normal: 'skills',
  projects: 'projects',
  recruiter: 'recruiter'
};

// Shared pointer-driven interactions -----------------------------------

function useTilt(strength = 10) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useTransform(py, [0, 1], [strength, -strength]);
  const rotateY = useTransform(px, [0, 1], [-strength, strength]);

  const handleTiltMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return { rotateX, rotateY, handleTiltMove, resetTilt };
}

function useMagnetic(strength = 14) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 22, mass: 0.4 });
  const y = useSpring(my, { stiffness: 300, damping: 22, mass: 0.4 });

  const handleMagneticMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width - 0.5) * strength);
    my.set(((event.clientY - rect.top) / rect.height - 0.5) * strength);
  };

  const resetMagnetic = () => {
    mx.set(0);
    my.set(0);
  };

  return { x, y, handleMagneticMove, resetMagnetic };
}

function Magnetic({ as: Component = motion.a, className, children, strength = 14, ...rest }) {
  const { x, y, handleMagneticMove, resetMagnetic } = useMagnetic(strength);
  return (
    <Component
      className={className}
      style={{ x, y }}
      onMouseMove={handleMagneticMove}
      onMouseLeave={resetMagnetic}
      {...rest}
    >
      {children}
    </Component>
  );
}

function CursorGlow() {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 220, damping: 32, mass: 0.5 });
  const y = useSpring(my, { stiffness: 220, damping: 32, mass: 0.5 });

  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduceMotion) return undefined;

    const handleMove = (event) => {
      mx.set(event.clientX);
      my.set(event.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mx, my]);

  return <motion.div className="cursor-glow" style={{ x, y }} aria-hidden="true" />;
}

function AnimatedNumber({ value }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <strong ref={ref}>
      {display}
      {suffix}
    </strong>
  );
}

const GLITCH_CHARS = '!<>-_\\/[]{}=+*^?#$%&~';

function useScrambleText(text, { duration = 1300, trigger = 0 } = {}) {
  const [output, setOutput] = useState(text);
  const frameRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setOutput(text);
      return undefined;
    }

    const chars = text.split('');
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const revealCount = Math.floor(progress * chars.length);

      const next = chars
        .map((char, index) => {
          if (char === ' ' || char === '-') return char;
          if (index < revealCount) return char;
          return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        })
        .join('');

      setOutput(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setOutput(text);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, duration, trigger]);

  return output;
}

function GlitchName({ text }) {
  const [trigger, setTrigger] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const scrambled = useScrambleText(text, { duration: 1300, trigger });

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let timeoutId;
    let flickerId;
    const scheduleGlitch = () => {
      timeoutId = setTimeout(() => {
        setIsGlitching(true);
        flickerId = setTimeout(() => setIsGlitching(false), 380);
        scheduleGlitch();
      }, 4500 + Math.random() * 4000);
    };
    scheduleGlitch();

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(flickerId);
    };
  }, []);

  return (
    <h2 className="glitch-name" aria-label={text}>
      <span
        className={`glitch-text${isGlitching ? ' glitching' : ''}`}
        data-text={text}
        aria-hidden="true"
        onMouseEnter={() => {
          setTrigger((value) => value + 1);
          setIsGlitching(true);
        }}
        onMouseLeave={() => setIsGlitching(false)}
      >
        {scrambled}
      </span>
    </h2>
  );
}

function LogoMark({ type }) {
  if (type === 'btm') {
    return (
      <div className="logo logo-btm" aria-label="BTM.CarCrew loading screen logo">
        <img src="/logos/btm-loader-logo.png" alt="BTM.CarCrew logo" loading="lazy" />
      </div>
    );
  }

  if (type === 'replica') {
    return (
      <div className="logo logo-replica">
        <img src="/logos/replicamd-logo.svg" alt="ReplicaMD logo" loading="lazy" />
      </div>
    );
  }

  if (type === 'gh') {
    return (
      <div className="logo logo-gh">
        <GitBranch size={26} />
        <span>GH</span>
      </div>
    );
  }

  return (
    <div className="logo logo-adt">
      <img src="/logos/ardjun6-icon.svg" alt="Ardjun6.nl logo" loading="lazy" />
    </div>
  );
}

function Shell({ mode, setMode }) {
  const [drawer, setDrawer] = useState(false);
  const selected = modes.find((item) => item.id === mode) ?? modes[0];

  return (
    <header className="topbar">
      <button className="brand" onClick={() => setMode('weird')} aria-label="Go to welcome">
        <span className="brand-mark">A6</span>
        <span>
          <strong>Ardjun</strong>
          <small>interactive portfolio</small>
        </span>
      </button>

      <nav className="mode-tabs" aria-label="Portfolio modes">
        {modes.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={mode === item.id ? 'active' : ''}
              onClick={() => setMode(item.id)}
              title={item.title}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <Magnetic
        as={motion.a}
        href={`mailto:${profile.email}`}
        className="topbar-contact"
        aria-label="Email Ardjun"
        strength={10}
      >
        <Mail size={17} aria-hidden="true" />
        <span>Contact</span>
      </Magnetic>

      <button className="menu-button" onClick={() => setDrawer(true)} aria-label="Open menu">
        <Menu size={21} />
      </button>

      <AnimatePresence>
        {drawer && (
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside
              className="drawer"
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              transition={{ type: 'spring', damping: 26, stiffness: 230 }}
            >
              <button className="icon-button close" onClick={() => setDrawer(false)} aria-label="Close menu">
                <X size={20} />
              </button>
              <p className="eyebrow">Current mode</p>
              <h2>{selected.title}</h2>
              {modes.map((item) => (
                <button
                  key={item.id}
                  className="drawer-link"
                  onClick={() => {
                    setMode(item.id);
                    setDrawer(false);
                  }}
                >
                  {item.label}
                </button>
              ))}
              <a href={`mailto:${profile.email}`} className="drawer-link drawer-contact">
                <Mail size={17} aria-hidden="true" />
                Email {profile.email}
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SelectionCard({ item, index, isActive, onSelect }) {
  const Icon = item.icon;
  const [burst, setBurst] = useState(0);
  const burstParticles = useMemo(() => Array.from({ length: 34 }, (_, i) => i), []);
  const { rotateX, rotateY, handleTiltMove, resetTilt } = useTilt(9);

  return (
    <motion.button
      className={`selection-card ${isActive ? 'selected' : ''}`}
      onClick={onSelect}
      onMouseEnter={() => {
        if (item.id === 'weird') {
          setBurst((value) => value + 1);
        }
      }}
      onMouseMove={handleTiltMove}
      onMouseLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 220, damping: 24, delay: index * 0.04 }}
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="selection-index">0{index + 1}</span>
      {item.id === 'weird' && (
        <span className="burst-field" aria-hidden="true">
          <AnimatePresence>
            {burstParticles.map((particle) => (
              <motion.i
                key={`${burst}-${particle}`}
                className={particle % 4 === 0 ? 'burst-particle hot' : 'burst-particle'}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
                animate={{
                  x: Math.cos((particle / burstParticles.length) * Math.PI * 2) * (70 + (particle % 8) * 12),
                  y: Math.sin((particle / burstParticles.length) * Math.PI * 2) * (54 + (particle % 7) * 10),
                  opacity: [0, 1, 0],
                  scale: [0.4, particle % 4 === 0 ? 1.35 : 1, 0.2],
                  rotate: particle * 19
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
              />
            ))}
          </AnimatePresence>
        </span>
      )}
      <Icon size={30} />
      <strong>{item.label}</strong>
      <small>{item.detail}</small>
    </motion.button>
  );
}

function LaunchMenu({ mode, setMode }) {
  return (
    <section className="launch" id="home" aria-label="Portfolio selection menu">
      <div className="launch-copy">
        <div className="launch-profile">
          <img src={profile.headshot} alt="Ardjun Debi-Tewarie" />
          <span>
            <strong>{profile.name}</strong>
            <small>{profile.role}</small>
          </span>
        </div>
        <p className="eyebrow">Selection menu</p>
        <ParticleHeadline />
        <p>
          Stay weird is still here because that is part of how I think. Pick a route into my study, work, and the way I turn demands into useful fixes.
        </p>
      </div>
      <div className="selection-grid">
        {modes.map((item, index) => (
          <SelectionCard
            key={item.id}
            item={item}
            index={index}
            isActive={mode === item.id}
            onSelect={() => setMode(item.id)}
          />
        ))}
      </div>
      <motion.button
        className="scroll-cue"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to explore"
      >
        <ChevronDown size={22} />
      </motion.button>
    </section>
  );
}

function ParticleHeadline() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const colors = ['#ebe7df', '#2f9e57', '#7c8cff', '#ea7317'];
    const config = {
      particleSize: 2.8,
      particleGap: 4,
      radius: 95,
      strength: 6.5,
      friction: 0.76,
      ease: 0.055,
      maxFontSize: 174
    };

    const createParticles = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const cssFontSize = Number.parseFloat(getComputedStyle(canvas).getPropertyValue('--particle-font-size'));
      let fontSize = cssFontSize || Math.min(config.maxFontSize, rect.width * 0.31, rect.height * 0.86);
      ctx.font = `1000 ${fontSize}px Inter, system-ui, sans-serif`;
      while (ctx.measureText('weird').width > rect.width * 0.98 && fontSize > 54) {
        fontSize -= 4;
        ctx.font = `1000 ${fontSize}px Inter, system-ui, sans-serif`;
      }

      ctx.fillStyle = '#fff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('weird', 0, rect.height / 2);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const particles = [];
      const step = config.particleGap * dpr;
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          const alpha = imageData.data[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3];
          if (alpha > 128) {
            particles.push({
              x: x / dpr,
              y: y / dpr,
              baseX: x / dpr,
              baseY: y / dpr,
              vx: 0,
              vy: 0,
              color: colors[Math.floor(Math.random() * colors.length)],
              size: config.particleSize + Math.random() * 1.2
            });
          }
        }
      }
      particlesRef.current = particles;
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const mouse = mouseRef.current;

      for (const particle of particlesRef.current) {
        if (mouse.active) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < config.radius) {
            const power = (1 - distance / config.radius) * config.strength;
            particle.vx += (dx / distance) * power;
            particle.vy += (dy / distance) * power;
          }
        }

        particle.vx += (particle.baseX - particle.x) * config.ease;
        particle.vy += (particle.baseY - particle.y) * config.ease;
        particle.vx *= config.friction;
        particle.vy *= config.friction;
        particle.x += particle.vx;
        particle.y += particle.vy;

        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(createParticles);
    observer.observe(canvas);
    createParticles();
    draw();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const updateMouse = (event) => {
    // Coordinates are measured against the canvas itself (not the whole
    // heading), so the particles only react once the cursor is actually
    // over the "weird" glyphs rather than as soon as it enters the heading.
    const rect = event.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true
    };
  };

  return (
    <h1 className="particle-headline" aria-label="Stay weird">
      <span className="solid-stay" aria-hidden="true">stay</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onMouseMove={updateMouse}
        onMouseLeave={() => {
          mouseRef.current.active = false;
        }}
      />
    </h1>
  );
}

function Hero({ mode }) {
  const heroRef = useRef(null);
  const scene = useMemo(() => Array.from({ length: 18 }, (_, index) => index), []);
  const particles = useMemo(() => Array.from({ length: 76 }, (_, index) => index), []);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const kineticY = useTransform(scrollYProgress, [0, 1], [-46, 46]);
  const sparkY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={heroRef} id="about" className={`hero hero-${mode}`}>
      <motion.div className="kinetic-field" style={{ y: kineticY }} aria-hidden="true">
        {scene.map((item) => (
          <motion.span
            key={item}
            animate={{ y: [0, item % 2 ? 24 : -18, 0], rotate: [0, 12, -8, 0] }}
            transition={{ duration: 5 + (item % 5), repeat: Infinity, ease: 'easeInOut' }}
            style={{ '--x': `${(item * 13) % 96}%`, '--y': `${(item * 29) % 88}%` }}
          />
        ))}
      </motion.div>
      {mode === 'weird' && (
        <motion.div className="particle-field" style={{ y: sparkY }} aria-hidden="true">
          {particles.map((item) => (
            <motion.span
              key={item}
              className={item % 5 === 0 ? 'spark large' : item % 3 === 0 ? 'spark medium' : 'spark'}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: [0.12, 0.9, 0.24],
                x: [0, item % 2 ? 28 : -22, item % 4 ? -8 : 16],
                y: [0, item % 3 ? -34 : 26, 0],
                scale: [0.6, item % 5 === 0 ? 1.4 : 1, 0.7]
              }}
              transition={{
                duration: 4.2 + (item % 8) * 0.35,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: (item % 9) * 0.12
              }}
              style={{
                '--px': `${(item * 37) % 100}%`,
                '--py': `${(item * 61) % 100}%`
              }}
            />
          ))}
        </motion.div>
      )}
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <img className="hero-inline-photo" src={profile.headshot} alt="" aria-hidden="true" />
        <p className="eyebrow">{profile.location}</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p>{profile.summary}</p>
        <div className="quick-facts" aria-label="Quick facts">
          {quickFacts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div className="quick-fact" key={fact.label}>
                <Icon size={16} aria-hidden="true" />
                <div>
                  <strong>{fact.label}</strong>
                  <small>{fact.detail}</small>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hero-actions">
          <Magnetic as={motion.a} href={`mailto:${profile.email}`} className="primary-action" strength={12}>
            <Mail size={18} />
            Contact me
          </Magnetic>
          <Magnetic
            as={motion.a}
            href={profile.cv}
            download
            className="secondary-action"
            strength={12}
          >
            <Download size={18} />
            Download CV
          </Magnetic>
          <Magnetic
            as={motion.a}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="secondary-action"
            strength={12}
          >
            <GitBranch size={18} />
            GitHub
          </Magnetic>
          <Magnetic
            as={motion.a}
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="secondary-action"
            strength={12}
          >
            <ContactRound size={18} />
            LinkedIn
          </Magnetic>
        </div>
      </motion.div>
      <StatusPanel />
    </section>
  );
}

const statusStats = [
  { value: 'ADS+AI', label: 'Current study' },
  { value: '24+', label: 'Public repos' },
  { value: '4', label: 'Live projects' }
];

const statusTaglines = [
  'Currently studying at Haagse Hogeschool',
  'I understand demands first, then shape the wishes',
  'Python, data tooling, React, PHP, Docker',
  'Software Development background from Grafisch Lyceum Rotterdam'
];

function StatusPanel() {
  const [tagIndex, setTagIndex] = useState(0);
  const { rotateX, rotateY, handleTiltMove, resetTilt } = useTilt(5);

  useEffect(() => {
    const id = setInterval(() => {
      setTagIndex((value) => (value + 1) % statusTaglines.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="signal-panel"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleTiltMove}
      onMouseLeave={resetTilt}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="portrait-card">
        <img src={profile.headshot} alt="Ardjun Debi-Tewarie" />
      </div>
      <div className="signal-status">
        <span className="live-dot" aria-hidden="true" />
        <small>Available now</small>
      </div>
      <div className="signal-stats">
        {statusStats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <small>{stat.label}</small>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={tagIndex}
          className="signal-tagline"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          {statusTaglines[tagIndex]}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}

function Projects() {
  const [active, setActive] = useState(0);
  const { rotateX, rotateY, handleTiltMove, resetTilt } = useTilt(6);

  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <h2>Selected work</h2>
      </div>
      <div className="project-stage">
        <div className="project-list">
          {projects.map((project, index) => (
            <motion.button
              key={project.name}
              className={active === index ? 'active' : ''}
              onClick={() => setActive(index)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <LogoMark type={project.logo} />
              <span>
                <strong>{project.name}</strong>
                <small>{project.code}</small>
              </span>
              {project.status === 'building' && (
                <span className="building-chip" aria-label="Currently building">
                  <span className="live-dot" aria-hidden="true" />
                  Building
                </span>
              )}
            </motion.button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.article
            key={projects[active].name}
            className="project-detail"
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            onMouseMove={handleTiltMove}
            onMouseLeave={resetTilt}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
          >
            {projects[active].status === 'building' && (
              <span className="building-flag">
                <span className="live-dot" aria-hidden="true" />
                Currently building this
              </span>
            )}
            <LogoMark type={projects[active].logo} />
            <h3>{projects[active].name}</h3>
            <p>{projects[active].description}</p>
            <div className="chips">
              {projects[active].stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <Magnetic
              as={motion.a}
              href={projects[active].url}
              target="_blank"
              rel="noreferrer"
              className="text-link"
              strength={10}
            >
              Open project <ArrowUpRight size={17} />
            </Magnetic>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SkillCard({ group, items }) {
  const { rotateX, rotateY, handleTiltMove, resetTilt } = useTilt(8);
  return (
    <motion.article
      className="skill-card"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={handleTiltMove}
      onMouseLeave={resetTilt}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="skill-icon">{group === 'Data & AI' ? <BrainCircuit /> : group === 'Workflow' ? <TerminalSquare /> : <Code2 />}</div>
      <h3>{group}</h3>
      <div className="chips">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </motion.article>
  );
}

function SkillMatrix() {
  return (
    <section className="section compact" id="skills">
      <div className="section-heading">
        <h2>Data, AI and development stack</h2>
      </div>
      <div className="skill-grid">
        {skills.map(([group, ...items]) => (
          <SkillCard key={group} group={group} items={items} />
        ))}
      </div>
    </section>
  );
}

function TimelineItem({ period, title, place, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -6 }}
    >
      <span>{period}</span>
      <h3>{title}</h3>
      <p>{place}</p>
    </motion.article>
  );
}

function Timeline() {
  return (
    <section className="section timeline-section">
      <div className="section-heading">
        <h2>Education and experience</h2>
      </div>
      <div className="timeline">
        {education.map(([period, title, place], index) => (
          <TimelineItem key={title} period={period} title={title} place={place} index={index} />
        ))}
      </div>
    </section>
  );
}

function RecruiterPanel() {
  return (
    <motion.section
      className="recruiter"
      id="recruiter"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div>
        <h2>Bring me in for data questions, AI projects, and practical product thinking.</h2>
        <p>
          I currently study Applied Data Science & Artificial Intelligence at Haagse Hogeschool. My Software Development background gives me a practical base, but my current focus is asking the right questions, understanding the demands, and then turning wishes into clear, useful solutions.
        </p>
      </div>
      <div className="contact-grid">
        <Magnetic as={motion.a} href={`mailto:${profile.email}`} strength={10}>
          <Mail size={19} />
          {profile.email}
        </Magnetic>
        <Magnetic as={motion.a} href={profile.github} target="_blank" rel="noreferrer" strength={10}>
          <GitBranch size={19} />
          github.com/Ardjun6
        </Magnetic>
        <Magnetic as={motion.a} href={profile.linkedin} target="_blank" rel="noreferrer" strength={10}>
          <ContactRound size={19} />
          LinkedIn profile
        </Magnetic>
        <Magnetic as={motion.a} href={profile.site} target="_blank" rel="noreferrer" strength={10}>
          <ArrowUpRight size={19} />
          ardjun6.nl
        </Magnetic>
        <Magnetic as={motion.a} href={profile.cv} download strength={10}>
          <Download size={19} />
          Download CV
        </Magnetic>
      </div>
    </motion.section>
  );
}

function ModeRibbon({ mode }) {
  const selected = modes.find((item) => item.id === mode) ?? modes[0];
  return (
    <motion.div className="mode-ribbon" layout>
      <span>{selected.label}</span>
      <strong>{selected.title}</strong>
      <small>{selected.detail}</small>
    </motion.div>
  );
}

export default function App() {
  const [mode, setMode] = useState('weird');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 28, mass: 0.25 });

  const goToMode = (id) => {
    setMode(id);
    const targetId = modeSections[id] ?? 'home';
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className={`app mode-${mode}`}>
      <CursorGlow />
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Shell mode={mode} setMode={goToMode} />
      <main>
        <LaunchMenu mode={mode} setMode={goToMode} />
        <ModeRibbon mode={mode} />
        <Hero mode={mode} />
        <Projects />
        <SkillMatrix />
        <Timeline />
        <RecruiterPanel />
      </main>
    </div>
  );
}
