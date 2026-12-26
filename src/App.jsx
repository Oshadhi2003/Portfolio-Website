import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, MotionConfig } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Send,
  FileText,
  Menu,
  X,
  Code2,
  Layout,
  Server,
  CheckCircle2,
  Wrench,
  Terminal,
  Network,
  Sparkles,
  Bluetooth,
  LayoutDashboard,
  GraduationCap,
  HeartHandshake,
  Award,
  Trophy,
} from 'lucide-react';

/* --- ANIMATIONS --- */
const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

/* --- DATA --- */
const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const experience = [
  {
    role: 'Intern Full Stack Developer',
    company: 'iTeq Solution Center (Hybrid)',
    period: 'Jun 2026 - Nov 2026',
    highlights: [
      'Developed frontend and backend features for a microservices ERP system using Next.js and Node.js, covering finance, procurement, inventory and fleet modules.',
      'Implemented role-based access control across multiple modules.',
      'Designed and built responsive company and client websites with React.',
    ],
  },
];

const techStack = [
  {
    title: 'Languages',
    icon: Code2,
    cardClass: 'card-violet',
    items: ['JavaScript', 'Java', 'Python', 'C', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    icon: Layout,
    cardClass: 'card-blue',
    items: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'Figma'],
  },
  {
    title: 'Backend',
    icon: Server,
    cardClass: 'card-teal',
    items: ['Node.js', 'Spring Boot', 'REST APIs', 'gRPC', 'Sequelize', 'MySQL'],
  },
  {
    title: 'Testing',
    icon: CheckCircle2,
    cardClass: 'card-pink',
    items: ['JUnit 5', 'Postman', 'Selenium', 'API testing'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    cardClass: 'card-amber',
    items: ['Git', 'GitHub', 'Azure DevOps', 'Jira', 'Agile/Scrum'],
  },
];

const projects = [
  {
    title: 'TestLang++',
    category: 'QA Automation | Compiler',
    isGroup: false,
    cardClass: 'card-violet',
    image: '/projects/testlang.png',
    icon: Terminal,
    tech: ['Java', 'JUnit 5', 'Spring Boot'],
    desc: 'A compiler that turns simple scripts into JUnit 5 API tests, with precise error reporting.',
    link: 'https://drive.google.com/file/d/1l_HCs6l6L5XuJ57pJP6ehozRCHng4HQw/view',
  },
  {
    title: 'Distributed Payment System',
    category: 'Backend | Distributed Systems',
    isGroup: true,
    cardClass: 'card-blue',
    image: '/projects/payment.png',
    noFramePadding: true,
    icon: Network,
    tech: ['Python', 'gRPC', 'Consensus'],
    desc: 'Fault-tolerant transaction processing with custom consensus and automated node recovery.',
    link: null,
  },
  {
    title: 'Mentora',
    category: 'Mobile | AI',
    isGroup: true,
    cardClass: 'card-teal',
    image: '/projects/mentora.png',
    noFramePadding: true,
    icon: Sparkles,
    tech: ['React Native', 'AI', 'HCI Principles'],
    desc: 'A cross-platform AI career guidance app, shaped by requirement gathering and user testing.',
    link: 'https://drive.google.com/file/d/1Y88_M44eF0hLUdIJTMe3tU5XXIf0j0oz/view',
  },
  {
    title: 'Kinetic Kicks',
    category: 'IoT | Mobile',
    isGroup: true,
    cardClass: 'card-pink',
    image: '/projects/kinetic.png',
    icon: Bluetooth,
    tech: ['React Native', 'Bluetooth', 'IoT'],
    desc: 'A Bluetooth dashboard showing live power generation data from a smart shoe.',
    link: 'https://drive.google.com/file/d/1-V6We75NyKcpBBwlABde0EfhRPdAcJeo/view',
  },
  {
    title: 'Mobile Repair Shop',
    category: 'Full-Stack | Web',
    isGroup: true,
    cardClass: 'card-amber',
    image: '/projects/repair.png',
    icon: LayoutDashboard,
    tech: ['React', 'Admin Dashboard', 'SPA'],
    desc: 'An admin dashboard with customer status tracking, covered by end-to-end test scenarios.',
    link: 'https://drive.google.com/file/d/18t2IIBw0g8C-lMtNjLFvukwaRIC8ADMU/view',
  },
];

const education = [
  {
    school: 'SLIIT',
    degree: 'BSc (Hons) in Computer Science',
    year: 'Expected Nov 2027',
  },
  {
    school: 'Sujatha Vidyalaya',
    degree: 'GCE Advanced Level (Physical Science Stream)',
    year: 'Completed',
  },
];

const certifications = [
  'Introduction to Programming Using Python (UoM)',
  'Artificial Intelligence - Beginners Guide (Simplilearn)',
  'Web Design for Beginners (UoM)',
];

const achievements = [
  {
    title: 'Most Innovative Idea - INNOVELEC',
    year: '2025',
    featured: true,
    quiet: false,
  },
  {
    title: '1st Runners-Up - SDG Youth Challenge',
    year: '2024',
    featured: false,
    quiet: false,
  },
  {
    title: '5th Place: Startup Spark - Techno',
    year: '2024',
    featured: false,
    quiet: false,
  },
  {
    title: 'Finalist - SSD SDG Project Competition',
    year: '2025',
    featured: false,
    quiet: false,
  },
  {
    title: 'Participant - IDEALIZE',
    year: '2024',
    featured: false,
    quiet: true,
  },
];

const volunteering = [
  'Secretary Team Member - SLIITXtreme 4.0 (IEEE Computer Society)',
  'Coordination Team Member - CYBERSHIELD 5.0 (IEEE Computer Society of SLIIT)',
];

function SectionHeading({ title }) {
  return (
    <div className="mb-10">
      <div className="w-8 h-[2px] bg-[#A78BFA] mb-3 rounded-full" />
      <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>
    </div>
  );
}

function ProjectVisual({ project, failed, onError }) {
  const Icon = project.icon;

  return (
    <div className="aspect-video w-full overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#11111B] relative flex items-center justify-center">
      {project.image && !failed ? (
        <div
          className={`w-full h-full flex items-center justify-center ${
            project.noFramePadding ? '' : 'p-3 sm:p-4'
          }`}
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            onError={() => onError(project.title)}
            className="max-w-full max-h-full w-auto h-auto object-contain rounded-[8px] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="project-pattern w-full h-full flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          <div className="w-14 h-14 rounded-[12px] bg-[#11111B]/90 border border-white/[0.08] flex items-center justify-center text-[#C4B5FD]">
            <Icon size={24} strokeWidth={1.75} />
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [failedImages, setFailedImages] = useState({});

  const handleImageError = (title) => {
    setFailedImages((prev) => ({ ...prev, [title]: true }));
  };

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative bg-[#09090F] min-h-screen text-zinc-100 font-sans selection:bg-[#A78BFA]/30 selection:text-white overflow-x-hidden">
        {/* Static ambient background glows behind all sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          <div className="absolute top-[20%] right-[6%] w-[560px] h-[560px] rounded-full bg-[#A78BFA]/[0.26] blur-[140px]" />
          <div className="absolute top-[38%] left-[8%] w-[640px] h-[640px] rounded-full bg-[#60A5FA]/[0.25] blur-[140px]" />
          <div className="absolute top-[58%] right-[8%] w-[620px] h-[620px] rounded-full bg-[#2DD4BF]/[0.25] blur-[140px]" />
          <div className="absolute top-[80%] left-[8%] w-[560px] h-[560px] rounded-full bg-[#F472B6]/[0.25] blur-[140px]" />
        </div>

        {/* --- STICKY NAVIGATION --- */}
        <header className="sticky top-0 z-50 bg-[#09090F]/80 backdrop-blur-md border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a
              href="#about"
              className="inline-flex items-center min-h-11 font-heading font-bold text-lg tracking-tight text-white hover:text-[#C4B5FD] transition-colors"
            >
              Oshadhi Manage
            </a>

            {/* Desktop Nav */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center md:gap-5 lg:gap-7 text-sm font-medium"
            >
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#A78BFA] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-[10px] border border-white/[0.08] bg-[#1B1B29] text-zinc-100 hover:border-[#A78BFA]/50 hover:text-[#C4B5FD] transition-colors inline-flex items-center gap-2"
              >
                <FileText size={14} />
                Resume
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#11111B] text-zinc-200 hover:text-white transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="md:hidden border-t border-white/[0.08] bg-[#09090F]/95 backdrop-blur-md px-6 py-4 flex flex-col gap-2 text-sm font-medium"
            >
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] flex items-center px-3 rounded-[10px] transition-colors ${
                      isActive
                        ? 'bg-[#11111B] text-[#C4B5FD]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 min-h-[44px] px-3 rounded-[10px] border border-white/[0.08] bg-[#1B1B29] text-[#C4B5FD] inline-flex items-center gap-2"
              >
                <FileText size={15} />
                Resume
              </a>
            </nav>
          )}
        </header>

        <main className="relative z-10">
          {/* --- HERO SECTION --- */}
          <section
            id="about"
            className="scroll-mt-20 py-10 sm:py-12 border-b border-white/[0.08] relative overflow-hidden"
          >
            {/* Faint fading grid & soft blurred colour areas */}
            <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-20 w-[420px] h-[420px] rounded-full bg-[#A78BFA]/[0.12] blur-[110px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-20 w-[360px] h-[360px] rounded-full bg-[#2DD4BF]/[0.08] blur-[110px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute top-1/3 left-1/3 w-[260px] h-[260px] rounded-full bg-[#F472B6]/[0.05] blur-[110px] pointer-events-none"
            />

            <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-[1fr_auto] items-center gap-10 lg:gap-16 relative z-10">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="max-w-2xl"
              >
                <p className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#C4B5FD] tracking-wide mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#A78BFA] shrink-0" />
                  <span>
                    Junior / Associate Software Engineer
                  </span>
                </p>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tight leading-[1.12] mb-5">
                  <span className="block text-white sm:whitespace-nowrap">
                    Hello, I&apos;m
                  </span>
                  <span className="inline-block pb-1 bg-gradient-to-r from-[#C4B5FD] to-[#F9A8D4] bg-clip-text text-transparent sm:whitespace-nowrap">
                    Oshadhi Manage
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl mb-6">
                  Full-stack developer and Computer Science undergraduate building web applications with React, Next.js and Node.js, with a strong grounding in testing and secure access control.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="px-6 py-3 rounded-[10px] bg-[#A78BFA] text-[#09090F] font-semibold text-sm hover:bg-[#C4B5FD] transition-colors"
                  >
                    View Work
                  </a>

                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-[10px] border border-white/[0.08] bg-[#11111B] text-zinc-100 font-medium text-sm hover:border-[#A78BFA]/50 hover:bg-[#1B1B29] transition-colors inline-flex items-center gap-2"
                  >
                    <FileText size={16} />
                    Resume
                  </a>

                  <div className="flex items-center gap-2 sm:ml-2">
                    <a
                      href="https://github.com/Oshadhi2003"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="w-11 h-11 inline-flex items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#11111B] text-zinc-300 hover:text-[#C4B5FD] hover:border-[#A78BFA]/40 transition-colors"
                    >
                      <Github size={19} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/oshadhi-manage-49032a346"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="w-11 h-11 inline-flex items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#11111B] text-zinc-300 hover:text-[#C4B5FD] hover:border-[#A78BFA]/40 transition-colors"
                    >
                      <Linkedin size={19} />
                    </a>
                    <a
                      href="#contact"
                      aria-label="Jump to contact form"
                      className="w-11 h-11 inline-flex items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#11111B] text-zinc-300 hover:text-[#C4B5FD] hover:border-[#A78BFA]/40 transition-colors"
                    >
                      <Mail size={19} />
                    </a>
                  </div>
                </div>

                {/* Three small coloured chips under buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-[10px] text-xs font-medium bg-[#60A5FA]/10 border border-[#60A5FA]/30 text-[#93C5FD]">
                    React
                  </span>
                  <span className="px-3 py-1 rounded-[10px] text-xs font-medium bg-[#A78BFA]/10 border border-[#A78BFA]/30 text-[#C4B5FD]">
                    Next.js
                  </span>
                  <span className="px-3 py-1 rounded-[10px] text-xs font-medium bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 text-[#5EEAD4]">
                    Node.js
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="justify-self-center lg:justify-self-end relative"
              >
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full bg-[#A78BFA]/[0.07] blur-3xl pointer-events-none"
                />
                <div className="relative w-64 sm:w-80 lg:w-[340px] aspect-[4/5] p-[1.5px] rounded-[16px] bg-gradient-to-br from-[#A78BFA] via-[#A78BFA]/60 to-[#2DD4BF] shadow-[var(--shadow-card)]">
                  <div className="w-full h-full rounded-[14.5px] overflow-hidden bg-[#11111B]">
                    <img
                      src="/profile.png"
                      alt="Portrait of Oshadhi Manage"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* --- EXPERIENCE (TIMELINE) --- */}
          <section
            id="experience"
            className="scroll-mt-20 py-16 lg:py-20 bg-transparent border-b border-white/[0.08]"
          >
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeIn}
              >
                <SectionHeading title="Experience" />

                <div className="relative pl-6 border-l border-white/[0.08] space-y-6">
                  {experience.map((exp, index) => (
                    <div key={index} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-[#A78BFA] ring-4 ring-[#09090F]"
                      />
                      <div className="card card-violet border rounded-[16px] p-6 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-5">
                          <div>
                            <h3 className="font-heading text-xl font-semibold text-white">
                              {exp.role}
                            </h3>
                            <p className="text-sm font-medium text-[#C4B5FD] mt-1">
                              {exp.company}
                            </p>
                          </div>
                          <span className="text-xs font-medium text-zinc-200 bg-[#1B1B29] border border-white/[0.08] px-3 py-1.5 rounded-[10px] self-start sm:text-right shrink-0">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="space-y-3 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                          {exp.highlights.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] mt-2.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* --- SKILLS --- */}
          <section
            id="skills"
            className="scroll-mt-20 py-16 lg:py-20 bg-transparent border-b border-white/[0.08]"
          >
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeIn}
              >
                <SectionHeading title="Technical Skills" />

                <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
                  {techStack.map((group, index) => {
                    const GroupIcon = group.icon;
                    return (
                      <div
                        key={group.title}
                        className={`card ${group.cardClass} border rounded-[16px] p-6 transition-colors ${
                          index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                        } ${
                          index === 1 || index === 2 ? 'lg:col-span-2' : ''
                        } ${index >= 3 ? 'lg:col-span-3' : ''}`}
                      >
                        <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#C4B5FD] mb-4 flex items-center gap-2">
                          <GroupIcon size={16} className="text-[#A78BFA]" />
                          <span>{group.title}</span>
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1.5 rounded-[10px] bg-[#1B1B29] border border-white/[0.08] hover:border-[#A78BFA]/40 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </section>

          {/* --- PROJECTS --- */}
          <section
            id="projects"
            className="scroll-mt-20 py-16 lg:py-20 bg-transparent border-b border-white/[0.08]"
          >
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeIn}
              >
                <SectionHeading title="Featured Projects" />

                {/* Featured Project: TestLang++ */}
                <article className={`card ${featuredProject.cardClass} group relative border rounded-[16px] p-6 mb-6 transition-all duration-300 hover:-translate-y-0.5`}>
                  <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-8 items-stretch">
                    <ProjectVisual
                      project={featuredProject}
                      failed={Boolean(failedImages[featuredProject.title])}
                      onError={handleImageError}
                    />

                    <div className="flex flex-col h-full">
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider text-[#A78BFA]">
                          {featuredProject.category}
                        </span>
                        <span className="text-xs font-medium text-[#C4B5FD] bg-[#A78BFA]/10 border border-[#A78BFA]/25 px-2.5 py-0.5 rounded-[10px]">
                          Featured
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                        {featuredProject.title}
                      </h3>

                      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 flex-grow">
                        {featuredProject.desc}
                      </p>

                      <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          {featuredProject.tech.map((t) => (
                            <span
                              key={t}
                              className="px-3 py-1.5 rounded-[10px] bg-[#1B1B29] border border-white/[0.08] text-xs font-medium text-zinc-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {featuredProject.link && (
                          <a
                            href={featuredProject.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-[10px] bg-[#A78BFA] text-[#09090F] font-semibold text-xs sm:text-sm hover:bg-[#C4B5FD] transition-colors shrink-0"
                          >
                            Demo video
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>

                {/* Other Projects: Equal-height 2-column grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {otherProjects.map((project) => (
                    <article
                      key={project.title}
                      className={`card ${project.cardClass} group border rounded-[16px] p-6 transition-all duration-300 hover:-translate-y-0.5 flex flex-col h-full`}
                    >
                      <div className="mb-5">
                        <ProjectVisual
                          project={project}
                          failed={Boolean(failedImages[project.title])}
                          onError={handleImageError}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider text-[#A78BFA]">
                          {project.category}
                        </span>
                        {project.isGroup && (
                          <span className="text-xs font-medium text-zinc-200 bg-[#1B1B29] border border-white/[0.08] px-2.5 py-0.5 rounded-[10px]">
                            Group project
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-white mb-2">
                        {project.title}
                      </h3>

                      <p className="text-sm text-zinc-300 leading-relaxed mb-5 flex-grow">
                        {project.desc}
                      </p>

                      <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="px-3 py-1.5 rounded-[10px] bg-[#1B1B29] border border-white/[0.08] text-xs font-medium text-zinc-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-11 px-3.5 py-2 rounded-[10px] border border-white/[0.08] bg-[#1B1B29] text-xs font-medium text-zinc-100 hover:border-[#A78BFA]/50 hover:text-[#C4B5FD] transition-colors shrink-0"
                          >
                            Demo video
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* --- EDUCATION, CERTIFICATIONS, VOLUNTEERING & ACHIEVEMENTS --- */}
          <section className="py-16 lg:py-20 bg-transparent border-b border-white/[0.08]">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeIn}
              >
                <SectionHeading title="Background & Recognition" />

                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  {/* Left Column: Education & Volunteering */}
                  <div className="flex flex-col gap-6 h-full">
                    <div className="card card-teal border rounded-[16px] p-6 transition-colors">
                      <h3 className="font-heading text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                        <GraduationCap size={18} className="text-[#A78BFA]" />
                        <span>Education</span>
                      </h3>
                      <div className="space-y-4">
                        {education.map((edu, index) => (
                          <div
                            key={index}
                            className={
                              index > 0 ? 'pt-4 border-t border-white/[0.08]' : ''
                            }
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-medium text-sm text-white">
                                {edu.school}
                              </h4>
                              <span className="text-xs font-medium px-2.5 py-0.5 rounded-[10px] bg-[#1B1B29] border border-white/[0.08] text-zinc-200 shrink-0">
                                {edu.year}
                              </span>
                            </div>
                            <p className="text-sm text-zinc-300 mt-1">
                              {edu.degree}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="card card-pink border rounded-[16px] p-6 transition-colors flex-1">
                      <h3 className="font-heading text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                        <HeartHandshake size={18} className="text-[#A78BFA]" />
                        <span>Volunteering</span>
                      </h3>
                      <ul className="space-y-3 text-sm text-zinc-200 leading-relaxed">
                        {volunteering.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Honors & Certifications */}
                  <div className="flex flex-col gap-6 h-full">
                    <div className="card card-amber border rounded-[16px] p-6 transition-colors">
                      <h3 className="font-heading text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                        <Trophy size={18} className="text-[#A78BFA]" />
                        <span>Honors &amp; Achievements</span>
                      </h3>
                      <ul className="space-y-3">
                        {achievements.map((award) => (
                          <li
                            key={award.title}
                            className={`flex items-center justify-between gap-3 text-sm ${
                              award.featured
                                ? 'p-3 rounded-[10px] bg-[#1B1B29] border border-[#A78BFA]/30'
                                : ''
                            }`}
                          >
                            <span
                              className={
                                award.featured
                                  ? 'font-semibold text-white'
                                  : award.quiet
                                  ? 'text-zinc-300'
                                  : 'font-medium text-zinc-200'
                              }
                            >
                              {award.title}
                            </span>
                            <span
                              className={`text-xs font-medium shrink-0 px-2.5 py-0.5 rounded-[10px] border ${
                                award.featured
                                  ? 'bg-[#A78BFA]/15 border-[#A78BFA]/30 text-[#C4B5FD]'
                                  : 'bg-[#1B1B29] border-white/[0.08] text-zinc-200'
                              }`}
                            >
                              {award.year}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="card card-blue border rounded-[16px] p-6 transition-colors flex-1">
                      <h3 className="font-heading text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                        <Award size={18} className="text-[#A78BFA]" />
                        <span>Certifications</span>
                      </h3>
                      <ul className="space-y-3 text-sm text-zinc-200 leading-relaxed">
                        {certifications.map((cert, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] mt-2 shrink-0" />
                            <span>{cert}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* --- CONTACT --- */}
          <section id="contact" className="scroll-mt-20 py-16 lg:py-20 bg-transparent">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeIn}
                className="grid md:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start"
              >
                <div className="md:pt-2">
                  <div className="w-8 h-[2px] bg-[#A78BFA] mb-3 rounded-full" />
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                    Let&apos;s Connect
                  </h2>
                  <p className="text-base text-zinc-300 leading-relaxed mb-8 max-w-md">
                    Open to junior and associate software roles.
                  </p>

                  <div className="space-y-3">
                    <a
                      href="mailto:oshadhimanage@gmail.com"
                      className="flex items-center gap-3 text-sm text-zinc-200 hover:text-[#C4B5FD] transition-colors py-1 min-w-0"
                    >
                      <span className="w-11 h-11 rounded-[10px] bg-[#11111B] border border-white/[0.08] inline-flex items-center justify-center text-[#A78BFA] shrink-0">
                        <Mail size={17} />
                      </span>
                      <span className="break-all">oshadhimanage@gmail.com</span>
                    </a>
                    <a
                      href="https://github.com/Oshadhi2003"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-zinc-200 hover:text-[#C4B5FD] transition-colors py-1 min-w-0"
                    >
                      <span className="w-11 h-11 rounded-[10px] bg-[#11111B] border border-white/[0.08] inline-flex items-center justify-center text-[#A78BFA] shrink-0">
                        <Github size={17} />
                      </span>
                      <span className="break-all">github.com/Oshadhi2003</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/oshadhi-manage-49032a346"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-zinc-200 hover:text-[#C4B5FD] transition-colors py-1 min-w-0"
                    >
                      <span className="w-11 h-11 rounded-[10px] bg-[#11111B] border border-white/[0.08] inline-flex items-center justify-center text-[#A78BFA] shrink-0">
                        <Linkedin size={17} />
                      </span>
                      <span className="min-w-0 break-words">
                        <span className="hidden sm:inline">linkedin.com/</span>in/oshadhi-manage-49032a346
                      </span>
                    </a>
                  </div>
                </div>

                <div className="card card-violet border p-6 rounded-[16px] transition-colors">
                  <form
                    action="https://formspree.io/f/meeljgkv"
                    method="POST"
                    className="space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-200 uppercase tracking-wider mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          className="w-full h-11 bg-[#09090F] border border-white/[0.08] rounded-[10px] px-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#A78BFA] transition-colors"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-200 uppercase tracking-wider mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          className="w-full h-11 bg-[#09090F] border border-white/[0.08] rounded-[10px] px-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#A78BFA] transition-colors"
                          placeholder="name@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-200 uppercase tracking-wider mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="4"
                        className="w-full bg-[#09090F] border border-white/[0.08] rounded-[10px] px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#A78BFA] transition-colors"
                        placeholder="Hi, I saw your portfolio..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-[#A78BFA] hover:bg-[#C4B5FD] text-[#09090F] font-semibold text-sm rounded-[10px] transition-colors flex items-center justify-center gap-2"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <footer className="relative z-10 bg-transparent border-t border-white/[0.08] py-8">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-300">
              © 2026 Oshadhi Manage. Crafted with React &amp; Tailwind.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Oshadhi2003"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 inline-flex items-center justify-center rounded-[10px] text-zinc-300 hover:text-[#C4B5FD] transition-colors"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/oshadhi-manage-49032a346"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 inline-flex items-center justify-center rounded-[10px] text-zinc-300 hover:text-[#C4B5FD] transition-colors"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="mailto:oshadhimanage@gmail.com"
                aria-label="Email"
                className="w-11 h-11 inline-flex items-center justify-center rounded-[10px] text-zinc-300 hover:text-[#C4B5FD] transition-colors"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
