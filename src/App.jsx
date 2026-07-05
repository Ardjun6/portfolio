import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Car,
  Code2,
  ContactRound,
  GitBranch,
  Layers3,
  Mail,
  Menu,
  Rocket,
  Sparkles,
  TerminalSquare,
  WandSparkles,
  X
} from 'lucide-react';

const profile = {
  name: 'Ardjun Debi-Tewarie',
  location: 'The Hague, Netherlands',
  role: 'Full Stack Developer + Applied Data Science & AI student',
  email: 'ardjundebitewarie@outlook.com',
  github: 'https://github.com/Ardjun6',
  linkedin: 'https://www.linkedin.com/in/ardjun-debi-tewarie-05340b2a9/',
  site: 'https://ardjun6.nl',
  summary:
    'First-year Applied Data Science & Artificial Intelligence student building business websites and data-aware web products with Python, React, Next.js, PHP, Docker, and modern frontend tooling.'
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
    title: 'Clean recruiter scan',
    detail: 'Straight to skills, projects, links, and contact.',
    icon: BriefcaseBusiness
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Things I created',
    detail: 'ReplicaMD, BTM.CarCrew, Ardjun6.nl, and GitHub work.',
    icon: Rocket
  },
  {
    id: 'recruiter',
    label: 'Recruiter',
    title: 'Why contact Ardjun',
    detail: 'Stack, education, proof of work, and fast contact routes.',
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
    description:
      'A clean writing space for connected plain Markdown notes. Built as a product-style web app with an emphasis on clarity, speed, and creator workflow.'
  },
  {
    name: 'BTM.CarCrew',
    url: 'https://btmcarcrew.eu',
    code: 'Car community platform',
    stack: ['React', 'Next.js', 'Community UX', 'Hostinger'],
    logo: 'btm',
    description:
      'A Dutch car enthusiast community site for events, crew identity, and automotive culture. The public site presents the crew as passion-driven and community-first.'
  },
  {
    name: 'Ardjun6.nl',
    url: 'https://ardjun6.nl',
    code: 'Personal portfolio',
    stack: ['Next.js', 'React', 'Docker', 'Tailwind CSS'],
    logo: 'adt',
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
  ['Frontend', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  ['Backend & CMS', 'PHP', 'MySQL', 'WordPress', 'Docker', 'Ubuntu', 'Hostinger'],
  ['Data & AI', 'Python', 'NumPy', 'Pandas', 'Scikit-learn', 'PyTorch', 'Matplotlib'],
  ['Workflow', 'Git', 'GitHub Actions', 'Documentation', 'Communication', 'Project ownership']
];

const education = [
  ['2025-2029', 'BSc Applied Data Science & AI', 'The Hague University of Applied Sciences'],
  ['2022-2025', 'Media Development', 'Grafisch Lyceum Rotterdam'],
  ['2025', 'Software Developer', 'Buro CITE, civil engineering web applications']
];

function LogoMark({ type }) {
  if (type === 'btm') {
    return (
      <div className="logo logo-btm" aria-label="Custom BTM.CarCrew inspired logo">
        <Car size={26} />
        <span>BTM</span>
      </div>
    );
  }

  if (type === 'replica') {
    return (
      <div className="logo logo-replica" aria-label="Custom ReplicaMD inspired logo">
        <Layers3 size={25} />
        <span>RMD</span>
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
      <Sparkles size={24} />
      <span>ADT</span>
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
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function LaunchMenu({ mode, setMode }) {
  const [weirdBurst, setWeirdBurst] = useState(0);
  const burstParticles = useMemo(() => Array.from({ length: 34 }, (_, index) => index), []);

  return (
    <section className="launch" aria-label="Portfolio selection menu">
      <div className="launch-copy">
        <p className="eyebrow">Selection menu</p>
        <ParticleHeadline />
        <p>
          Pick a path into Ardjun Debi-Tewarie's work. Every route is interactive, but each one is tuned for a different kind of visitor.
        </p>
      </div>
      <div className="selection-grid">
        {modes.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              className={`selection-card ${mode === item.id ? 'selected' : ''}`}
              onClick={() => setMode(item.id)}
              onMouseEnter={() => {
                if (item.id === 'weird') {
                  setWeirdBurst((value) => value + 1);
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 220, damping: 24, delay: index * 0.04 }}
              whileHover={{ y: -10, rotate: index % 2 ? 1.5 : -1.5, scale: 1.02 }}
              whileTap={{ scale: 0.97, rotate: 0 }}
            >
              <span className="selection-index">0{index + 1}</span>
              {item.id === 'weird' && (
                <span className="burst-field" aria-hidden="true">
                  <AnimatePresence>
                    {burstParticles.map((particle) => (
                      <motion.i
                        key={`${weirdBurst}-${particle}`}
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
        })}
      </div>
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
    const colors = ['#f6f4ec', '#d7ff3f', '#5fe3d4', '#ff6f59'];
    const config = {
      particleSize: 2.8,
      particleGap: 4,
      radius: 150,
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

  const explode = () => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    for (const particle of particlesRef.current) {
      const dx = particle.x - cx;
      const dy = particle.y - cy;
      const distance = Math.hypot(dx, dy) || 1;
      const power = 10 + Math.random() * 16;
      particle.vx += (dx / distance) * power;
      particle.vy += (dy / distance) * power;
    }
  };

  const updateMouse = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true
    };
  };

  return (
    <h1
      className="particle-headline"
      aria-label="Stay weird"
      onMouseEnter={explode}
      onMouseMove={updateMouse}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
    >
      <span className="solid-stay" aria-hidden="true">stay</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </h1>
  );
}

function Hero({ mode }) {
  const scene = useMemo(() => Array.from({ length: 18 }, (_, index) => index), []);
  const particles = useMemo(() => Array.from({ length: 76 }, (_, index) => index), []);
  return (
    <section className={`hero hero-${mode}`}>
      <div className="kinetic-field" aria-hidden="true">
        {scene.map((item) => (
          <motion.span
            key={item}
            animate={{ y: [0, item % 2 ? 24 : -18, 0], rotate: [0, 12, -8, 0] }}
            transition={{ duration: 5 + (item % 5), repeat: Infinity, ease: 'easeInOut' }}
            style={{ '--x': `${(item * 13) % 96}%`, '--y': `${(item * 29) % 88}%` }}
          />
        ))}
      </div>
      {mode === 'weird' && (
        <div className="particle-field" aria-hidden="true">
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
        </div>
      )}
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">{profile.location}</p>
        <h2>{profile.name}</h2>
        <p className="role">{profile.role}</p>
        <p>{profile.summary}</p>
        <div className="hero-actions">
          <a href={`mailto:${profile.email}`} className="primary-action">
            <Mail size={18} />
            Contact me
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="secondary-action">
            <GitBranch size={18} />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="secondary-action">
            <ContactRound size={18} />
            LinkedIn
          </a>
        </div>
      </motion.div>
      <motion.div className="signal-panel" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="orbital" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="eyebrow">Recruiter signal</p>
        <strong>React, Next.js, Python, PHP, Docker, AI tooling</strong>
        <small>Available for freelance work, collaborations, internships, and junior developer opportunities.</small>
      </motion.div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState(0);
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">Created things</p>
        <h2>Live work and code trails</h2>
      </div>
      <div className="project-stage">
        <div className="project-list">
          {projects.map((project, index) => (
            <button key={project.name} className={active === index ? 'active' : ''} onClick={() => setActive(index)}>
              <LogoMark type={project.logo} />
              <span>
                <strong>{project.name}</strong>
                <small>{project.code}</small>
              </span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.article
            key={projects[active].name}
            className="project-detail"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
          >
            <LogoMark type={projects[active].logo} />
            <h3>{projects[active].name}</h3>
            <p>{projects[active].description}</p>
            <div className="chips">
              {projects[active].stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <a href={projects[active].url} target="_blank" rel="noreferrer" className="text-link">
              Open project <ArrowUpRight size={17} />
            </a>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SkillMatrix() {
  return (
    <section className="section compact">
      <div className="section-heading">
        <p className="eyebrow">Code and framework stack</p>
        <h2>What recruiters can scan fast</h2>
      </div>
      <div className="skill-grid">
        {skills.map(([group, ...items]) => (
          <motion.article
            key={group}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -7, rotateX: 4, rotateY: -4 }}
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
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="section timeline-section">
      <div className="section-heading">
        <p className="eyebrow">Background</p>
        <h2>Education and experience</h2>
      </div>
      <div className="timeline">
        {education.map(([period, title, place]) => (
          <article key={title}>
            <span>{period}</span>
            <h3>{title}</h3>
            <p>{place}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function RecruiterPanel() {
  return (
    <section className="recruiter">
      <div>
        <p className="eyebrow">Recruiter contact card</p>
        <h2>Bring me in for web apps, AI/data projects, and fast product builds.</h2>
        <p>
          Ardjun combines a media development background with current Applied Data Science & AI study. The public portfolio and GitHub show React, Next.js, Python, PHP, Docker, Tailwind, WordPress, and data science tooling.
        </p>
      </div>
      <div className="contact-grid">
        <a href={`mailto:${profile.email}`}>
          <Mail size={19} />
          {profile.email}
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <GitBranch size={19} />
          github.com/Ardjun6
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <ContactRound size={19} />
          LinkedIn profile
        </a>
        <a href={profile.site} target="_blank" rel="noreferrer">
          <ArrowUpRight size={19} />
          ardjun6.nl
        </a>
      </div>
    </section>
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

  return (
    <div className={`app mode-${mode}`}>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Shell mode={mode} setMode={setMode} />
      <main>
        <LaunchMenu mode={mode} setMode={setMode} />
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
