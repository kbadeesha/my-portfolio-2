import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Mail, MoveUpRight, Phone } from 'lucide-react';
import { TechData } from '../../components/Tech/TechData';
import './Hero.css';

type ProjectReference = {
  projectId: string;
  label: string;
};

type ExperienceEntry = {
  company: string;
  location: string;
  dates: string;
  role: string;
  summary: string;
  technologies?: string;
  highlights: string[];
  selectedWork: ProjectReference[];
};

const experience: ExperienceEntry[] = [
  {
    company: 'Altura X Inc.',
    location: 'Osaka, Japan',
    dates: 'Sep 2025 — Feb 2026',
    role: 'Senior Software Engineer (Remote)',
    summary:
      'Contributed to Altura X, a Japanese online medical data platform for cloud-based examinations, electronic health records, and personalized health consulting.',
    technologies:
      'React.js (JavaScript) · Golang · gRPC · Apollo Client · Mock Server · Sass · CSS',
    highlights: [
      'Developed and integrated end-to-end features across the React.js frontend and Golang backend, ensuring smooth and secure data flow between user interfaces and backend systems.',
      'Translated pixel-perfect Figma designs into responsive, accessible experiences for desktop and mobile.',
      'Used gRPC and Apollo Client for client-server communication and API management, with a mock server to streamline integration and testing.',
      'Collaborated with designers and backend engineers to enhance performance and maintain scalable, clean architecture.',
    ],
    selectedWork: [
      { projectId: 'altura-x', label: 'Altura X · Online Medical Data Platform' },
    ],
  },
  {
    company: 'Softcodeit Solutions (Pvt) Ltd',
    location: 'Colombo, Sri Lanka',
    dates: 'Apr 2022 — Present',
    role: 'Software Engineer',
    summary:
      'Worked across product development, UI integration, full-stack features, and conversational AI for products in training, cybersecurity, streaming, real estate, and customer support.',
    technologies:
      'Angular · React · JavaScript · TypeScript · NestJS · PostgreSQL · MySQL · Redux · Kore.AI · Sass · CSS',
    highlights: [
      'Contributed to Traintiq, an employee training platform that transforms organizational processes and policies into scalable learning modules; built NestJS REST APIs with PostgreSQL for users, modules, and course data.',
      'Integrated Figma designs into responsive Angular interfaces for Traintiq and ZeroRisk, and embedded a vanilla JavaScript FAQ and support chatbot in Traintiq.',
      'Built SelfTV reporting features that bind backend data to downloadable reports for administrators.',
      'Developed BroadWalk digital and IVR support bots; text and voice interactions improved customer query resolution speed by 25%.',
      'Built voice and text credit-card support for Citizens Bank International, including balance, card-detail, and stolen-card flows.',
      'Engineered Rocket Lister’s React front end and admin panel with TypeScript and Redux; reusable components saved over 20 hours of development per month.',
      'Integrated Rocket Lister with NestJS and MySQL, presented client demos, and collaborated in an Agile Scrum team.',
    ],
    selectedWork: [
      { projectId: 'traintiq', label: 'Traintiq' },
      { projectId: 'zerorisk', label: 'ZeroRisk' },
      { projectId: 'selftv', label: 'SelfTV' },
      { projectId: 'broadwalk', label: 'BroadWalk' },
      {
        projectId: 'citizens-bank',
        label: 'Citizens Bank International',
      },
      { projectId: 'rocket-lister', label: 'Rocket Lister' },
    ],
  },
  {
    company: 'ITX360, Expo Lanka (Pvt) Ltd',
    location: 'Colombo, Sri Lanka',
    dates: 'Oct 2021 — Apr 2022',
    role: 'Intern Software Engineer',
    summary:
      'Helped bring internal tools to life for Shangri-La Hotels and Resorts.',
    technologies: 'ReactJS · JavaScript · Redux · CSS',
    highlights: [
      'Spearheaded frontend development of Shangri-La’s e-approval and petty cash systems using ReactJS, CSS, and Redux, supporting over 500 concurrent users.',
      'Contributed high-quality object-oriented code and collaborated across teams to deliver the initial scoped application in eight months.',
    ],
    selectedWork: [
      { projectId: 'shangri-la-approval', label: 'Shangri-La E-Approval' },
      { projectId: 'shangri-la-petty-cash', label: 'Shangri-La Petty Cash' },
    ],
  },
];

type PortfolioProject = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string;
  image: string;
  imageAlt: string;
  logo?: string;
  logoTheme?: 'light' | 'dark';
};

const personalProject: PortfolioProject = {
  id: 'wedceylon',
  number: '01',
  name: 'WedCeylon',
  category: 'Personal project · Wedding platform',
  description:
    'Full Stack Software Engineer · February 2026 — Present. Designed a responsive platform connecting couples with wedding vendors, using a feature-first React and TypeScript architecture. Built an AI-driven vendor recommendation experience inspired by Netflix, personalized by user preferences and browsing behavior.',
  stack: 'React · TypeScript · Vite · React Router · Material UI · Sass',
  image: '/Assets/Img/project_imgs/Img1.jpg',
  imageAlt: 'WedCeylon project preview placeholder',
};

const projects: PortfolioProject[] = [
  {
    id: 'altura-x',
    number: '01',
    name: 'Altura X',
    category: 'Professional · Digital health',
    description:
      'Contributed end-to-end features to a Japanese cloud-based medical platform for online examinations, electronic health records, and personalized health consulting. Integrated React interfaces with a Golang backend and delivered responsive, pixel-perfect Figma designs.',
    stack: 'React · JavaScript · Golang · gRPC · Apollo Client · Sass · CSS',
    image: '/Assets/Img/project_imgs/Img2.jpg',
    imageAlt: 'Altura X project preview placeholder',
    logo: '/Assets/Img/project_logos/altura-x.webp',
  },
  {
    id: 'traintiq',
    number: '02',
    name: 'Traintiq',
    category: 'Professional · Employee learning',
    description:
      'An employee training platform that transforms organizational processes and policies into scalable learning modules. Built NestJS REST APIs backed by PostgreSQL for users, training modules, and course data, integrated responsive Figma designs, and embedded a custom JavaScript FAQ and support chatbot.',
    stack: 'Angular · JavaScript · NestJS · PostgreSQL · Sass · CSS',
    image: '/Assets/Img/project_imgs/Img4.jpg',
    imageAlt: 'Traintiq project preview placeholder',
    logo: '/Assets/Img/project_logos/traintiq.png',
  },
  {
    id: 'zerorisk',
    number: '03',
    name: 'ZeroRisk',
    category: 'Professional · Fintech',
    description:
      'Integrated pixel-perfect Figma designs into ZeroRisk, a merchant management platform, using Angular and Sass. Built dynamic, maintainable components and responsive layouts for desktop and mobile.',
    stack: 'Angular · JavaScript · Sass',
    image: '/Assets/Img/project_imgs/Img3.jpg',
    imageAlt: 'ZeroRisk project preview placeholder',
    logo: '/Assets/Img/project_logos/zerorisk.svg',
  },
  {
    id: 'selftv',
    number: '04',
    name: 'SelfTV',
    category: 'Professional · Streaming',
    description:
      'Developed an Angular report-generating feature for the SelfTV streaming-service admin panel, binding backend data into downloadable reports so administrators can review performance.',
    stack: 'Angular · JavaScript · Sass · CSS',
    image: '/Assets/Img/project_imgs/Img4.jpg',
    imageAlt: 'SelfTV project preview placeholder',
    logo: '/Assets/Img/project_logos/selftv-logo.png',
  },
  {
    id: 'broadwalk',
    number: '05',
    name: 'BroadWalk',
    category: 'Professional · Conversational AI',
    description:
      'Built a customer support chatbot for BroadWalk Canada’s apartment listings to help users find rentals and answer property questions, plus an IVR for emergencies and maintenance requests. Multilingual flows, including French, helped improve query resolution speed by 25%; bot flows were tested with QA.',
    stack: 'Kore.AI XO · Smart Assist · JavaScript · IVR',
    image: '/Assets/Img/project_imgs/Img5.jpg',
    imageAlt: 'BroadWalk project preview placeholder',
    logo: '/Assets/Img/project_logos/bwalk.svg',
    logoTheme: 'dark',
  },
  {
    id: 'citizens-bank',
    number: '06',
    name: 'Citizens Bank International',
    category: 'Professional · Voice and digital banking',
    description:
      'Developed voice and text credit-card support for Citizens Bank International, automating balance checks, card-detail and transaction-history requests, and stolen-card or fraud reporting. Collaborated with QA to test both digital and voice flows.',
    stack: 'Kore.AI XO · Smart Assist · Bank Assist · JavaScript · IVR',
    image: '/Assets/Img/project_imgs/Img6.jpg',
    imageAlt: 'Citizens Bank project preview placeholder',
    logo: '/Assets/Img/project_logos/citizens.svg',
  },
  {
    id: 'rocket-lister',
    number: '07',
    name: 'Rocket Lister',
    category: 'Professional · Real estate',
    description:
      'Engineered the React front end of a real estate listing platform offering virtual twilight, video walkthroughs, MLS entries, and sign rentals. Built reusable components that saved over 20 hours of development per month and an admin panel for managing users, services, packages, and advertisements; integrated with a NestJS and MySQL backend.',
    stack: 'React · JavaScript · TypeScript · Redux · Sass · NestJS · MySQL',
    image: '/Assets/Img/project_imgs/Img1.jpg',
    imageAlt: 'Rocket Lister project preview placeholder',
    logo: '/Assets/Img/project_logos/rocket-lister.png',
  },
  {
    id: 'shangri-la-approval',
    number: '08',
    name: 'Shangri-La E-Approval',
    category: 'Professional · Hospitality',
    description:
      'Led ReactJS frontend development of Shangri-La’s internal e-approval system, designed to support more than 500 concurrent users. Delivered the initial scoped application in eight months through cross-team collaboration.',
    stack: 'React · CSS · Redux',
    image: '/Assets/Img/project_imgs/Img2.jpg',
    imageAlt: 'Shangri-La E-Approval project preview placeholder',
    logo: '/Assets/Img/project_logos/shangri-la.png',
  },
  {
    id: 'shangri-la-petty-cash',
    number: '09',
    name: 'Shangri-La Petty Cash',
    category: 'Professional · Hospitality',
    description:
      'Developed the frontend of Shangri-La’s petty cash management system alongside its e-approval application, using ReactJS, CSS, and Redux.',
    stack: 'React · CSS · Redux',
    image: '/Assets/Img/project_imgs/Img3.jpg',
    imageAlt: 'Shangri-La Petty Cash project preview placeholder',
    logo: '/Assets/Img/project_logos/shangri-la.png',
  },
];

const allProjects = [personalProject, ...projects];
const certifications = [
  'Kore.ai Experience Optimization Basic Training',
  'Kore.ai Experience Optimization Advanced Training',
];

const ProjectCard = ({
  project,
  featured = false,
  onOpen,
}: {
  project: PortfolioProject;
  featured?: boolean;
  onOpen: (project: PortfolioProject, trigger: HTMLButtonElement) => void;
}) => (
  <button
    className={`project-card reveal${featured ? ' project-card-featured' : ''}`}
    id={`project-${project.id}`}
    type="button"
    aria-label={`View ${project.name} project details`}
    onClick={(event) => onOpen(project, event.currentTarget)}
  >
    <div className="project-image-wrap">
      {project.logo ? (
        <div
          className={`project-logo-stage${
            project.logoTheme === 'dark' ? ' project-logo-stage-dark' : ''
          }`}
        >
          <img
            className="project-logo"
            src={project.logo}
            alt={`${project.name} official logo`}
            loading="lazy"
            data-parallax-speed="0.04"
            data-parallax-limit="6"
          />
        </div>
      ) : (
        <img
          className="project-image"
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          data-parallax-speed="0.08"
          data-parallax-limit="12"
        />
      )}
      <span className="project-number">{project.number}</span>
      <span className="project-image-label">
        {project.logo ? 'Official brand logo' : 'Preview image'}
      </span>
    </div>
    <div className="project-details">
      <p className="project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-meta">
        <span>{project.stack}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </div>
    </div>
  </button>
);

const ProjectModal = ({
  project,
  onClose,
}: {
  project: PortfolioProject;
  onClose: () => void;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      className="project-modal"
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="project-modal-image">
        {project.logo ? (
          <div
            className={`project-logo-stage${
              project.logoTheme === 'dark' ? ' project-logo-stage-dark' : ''
            }`}
          >
            <img
              className="project-logo"
              src={project.logo}
              alt={`${project.name} official logo`}
            />
          </div>
        ) : (
          <img src={project.image} alt={project.imageAlt} />
        )}
        <span className="project-image-label">
          {project.logo ? 'Official brand logo' : 'Preview image'}
        </span>
        <button
          className="project-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          autoFocus
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="project-modal-content">
        <p className="project-category">{project.category}</p>
        <h2 id="project-modal-title">{project.name}</h2>
        <p className="project-modal-description">{project.description}</p>
        <div className="project-modal-stack">
          <span>Tools &amp; technologies</span>
          <p>{project.stack}</p>
        </div>
      </div>
    </dialog>
  );
};

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const projectTriggerRef = useRef<HTMLButtonElement | null>(null);
  const projectOpenTimerRef = useRef<number | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const openProject = useCallback(
    (project: PortfolioProject, trigger: HTMLButtonElement) => {
      if (projectOpenTimerRef.current !== null) {
        window.clearTimeout(projectOpenTimerRef.current);
        projectOpenTimerRef.current = null;
      }
      projectTriggerRef.current = trigger;
      setSelectedProject(project);
    },
    [],
  );

  const closeProject = useCallback(() => {
    if (projectOpenTimerRef.current !== null) {
      window.clearTimeout(projectOpenTimerRef.current);
      projectOpenTimerRef.current = null;
    }
    setSelectedProject(null);
  }, []);

  const openExperienceProject = (
    projectId: string,
    trigger: HTMLButtonElement,
  ) => {
    const project = allProjects.find((item) => item.id === projectId);
    if (!project) {
      throw new Error(`No portfolio project found for "${projectId}".`);
    }

    const projectCard = document.getElementById(`project-${project.id}`);
    if (!projectCard) {
      throw new Error(`Project card "${project.id}" is missing from the page.`);
    }

    projectTriggerRef.current = trigger;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    projectCard.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
    projectOpenTimerRef.current = window.setTimeout(
      () => openProject(project, trigger),
      reducedMotion ? 0 : 650,
    );
  };

  useEffect(
    () => () => {
      if (projectOpenTimerRef.current !== null) {
        window.clearTimeout(projectOpenTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!selectedProject) projectTriggerRef.current?.focus();
  }, [selectedProject]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' },
    );

    revealItems.forEach((item) => observer.observe(item));

    const parallaxItems = document.querySelectorAll<HTMLElement>(
      '[data-parallax-speed]',
    );
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let frame = 0;
    const updateParallax = () => {
      if (prefersReducedMotion.matches) {
        parallaxItems.forEach((item) =>
          item.style.setProperty('--parallax-y', '0px'),
        );
        return;
      }

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2;
        parallaxItems.forEach((item) => {
          const speed = Number(item.dataset.parallaxSpeed);
          const bounds = (
            item.closest('.project-image-wrap, .project-modal-image') ?? item
          ).getBoundingClientRect();
          const distanceFromCenter =
            bounds.top + bounds.height / 2 - viewportCenter;
          const limit = Number(item.dataset.parallaxLimit ?? 20);
          const offset = Math.max(
            -limit,
            Math.min(limit, distanceFromCenter * -speed),
          );
          item.style.setProperty('--parallax-y', `${offset}px`);
        });
      });
    };

    window.addEventListener('scroll', updateParallax, { passive: true });
    window.addEventListener('resize', updateParallax);
    updateParallax();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateParallax);
    window.removeEventListener('resize', updateParallax);
    };
  }, []);

  return (
    <div className="page-shell">
      <section className="hero-section" id="home" ref={heroRef}>
        <div className="hero-inner content-width">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span className="status-dot" />
              Software engineer · Frontend developer
            </p>
            <h1 className="hero-title">
              Welcome to
              <br />
              my <em>universe.</em>
            </h1>
            <p className="hero-intro">
              Hi, I&apos;m Adeesha. I turn ideas into thoughtful digital
              experiences, from elegant web interfaces to helpful
              conversational AI.
            </p>
            <div className="hero-actions">
              <a className="button button-accent" href="#experience">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="text-link" href="#about">
                A little about me <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-footnote">
              <span>Based in Sri Lanka</span>
              <span className="footnote-line" />
              <span>Working worldwide</span>
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="Abstract orbital illustration"
            data-parallax-speed="0.3"
          >
            <div className="hero-orbit orbit-outer" />
            <div className="hero-orbit orbit-middle" />
            <div className="hero-orbit orbit-inner" />
            <div className="hero-planet" />
            <div className="hero-planet-glow" />
            <span className="orbit-point orbit-point-one" />
            <span className="orbit-point orbit-point-two" />
            <span className="hero-art-caption">CURIOUS BY NATURE</span>
            <span className="hero-art-index">01 — 03</span>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about">
          <span>Scroll to explore</span>
          <span className="scroll-cue-line" />
        </a>
        <span className="hero-side-note" aria-hidden="true">
          DESIGN · BUILD · REFINE
        </span>
      </section>

      <section className="section about-section" id="about">
        <div className="content-width about-layout">
          <div className="about-heading reveal reveal-left">
            <p className="eyebrow">A little about me</p>
            <h2 className="section-title">
              Making the digital
              <br />
              feel a little more <em>human.</em>
            </h2>
          </div>
          <div className="about-copy reveal reveal-right">
            <p>
              I&apos;m a full-stack developer, software engineer, and chatbot
              developer who loves bringing ideas to life on the web. I spend my
              days weaving code into immersive, intuitive experiences — where
              every interaction has a purpose and every detail feels
              considered.
            </p>
            <p>
              From a single interface to a full product ecosystem, I enjoy
              exploring new ways to turn complex problems into simple,
              meaningful digital moments.
            </p>
            <a className="inline-link" href="#expertise">
              What I work with <MoveUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="content-width about-rule">
          <span>01</span>
          <span />
          <span>Thoughtful by design. Practical by nature.</span>
        </div>
      </section>

      <section className="section expertise-section" id="expertise">
        <div className="content-width">
          <div className="section-heading reveal">
            <p className="eyebrow">Tools of the trade</p>
            <h2 className="section-title">A versatile toolkit.</h2>
            <p className="section-copy">
              Across the frontend, backend, and conversational interfaces, I
              choose the right tools to create resilient products and
              effortless experiences.
            </p>
          </div>
          <div className="technology-grid">
            {TechData.map((technology, index) => (
              <a
                className="technology-card reveal"
                href={technology.url}
                key={technology.name}
                target="_blank"
                rel="noopener noreferrer"
                style={{ transitionDelay: `${(index % 5) * 55}ms` }}
              >
                <span className="technology-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="technology-logo">
                  {technology.logo ? (
                    <img
                      src={technology.logo}
                      alt=""
                      loading="lazy"
                    />
                  ) : (
                    <span className="technology-monogram" aria-hidden="true">
                      {technology.name
                        .split(/[\s/]+/)
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 3)}
                    </span>
                  )}
                </span>
                <span className="technology-name">{technology.name}</span>
                <ArrowUpRight
                  className="technology-arrow"
                  size={15}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="content-width">
          <div className="section-heading reveal">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">A few things I&apos;ve helped build.</h2>
            <p className="section-copy">
              From independent ideas to collaborative client work, here are
              projects from across my journey. Images are temporary
              placeholders.
            </p>
          </div>
          <div className="personal-project-group">
            <div className="project-group-heading reveal">
              <span className="eyebrow">Independent work</span>
              <h3>Personal project</h3>
              <p>Self-directed product building, from idea through implementation.</p>
            </div>
            <ProjectCard
              project={personalProject}
              featured
              onOpen={openProject}
            />
          </div>
          <div className="professional-project-group">
            <div className="project-group-heading reveal">
              <span className="eyebrow">Selected collaborations</span>
              <h3>Professional projects</h3>
              <p>Products and experiences delivered with teams and clients.</p>
            </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                project={project}
                key={project.name}
                onOpen={openProject}
              />
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="content-width">
          <div className="section-heading reveal">
            <p className="eyebrow">The journey so far</p>
            <h2 className="section-title">Built through experience.</h2>
            <p className="section-copy">
              A collection of teams, challenges, and opportunities that have
              shaped the way I think about building for the web.
            </p>
          </div>
          <div className="experience-list">
            {experience.map((position) => (
              <article className="experience-item reveal" key={position.company}>
                <div className="experience-date">
                  <span>{position.dates}</span>
                  <span className="experience-marker" />
                </div>
                <div className="experience-content">
                  <div className="experience-topline">
                    <div>
                      <p className="experience-location">{position.location}</p>
                      <h3>{position.company}</h3>
                    </div>
                    <span className="experience-role">{position.role}</span>
                  </div>
                  <p className="experience-summary">{position.summary}</p>
                  <ul className="experience-highlights">
                    {position.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  {'technologies' in position && (
                    <p className="experience-technologies">
                      <span>Technologies</span>
                      {position.technologies}
                    </p>
                  )}
                  {position.selectedWork.length > 0 && (
                    <div className="experience-clients">
                      <span>Selected work</span>
                      {position.selectedWork.map((work) => (
                        <button
                          className="experience-work-link"
                          key={work.projectId}
                          type="button"
                          onClick={(event) =>
                            openExperienceProject(
                              work.projectId,
                              event.currentTarget,
                            )
                          }
                        >
                          {work.label}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section credentials-section" id="education">
        <div className="content-width">
          <div className="section-heading reveal">
            <p className="eyebrow">Academic background</p>
            <h2 className="section-title">Education</h2>
          </div>
          <article className="credential-card reveal">
            <span className="credential-mark" aria-hidden="true">
              B.Sc.
            </span>
            <div className="credential-content">
              <p className="credential-label">Applied Sciences · ICT</p>
              <h3>B.Sc. Applied Sciences ICT</h3>
              <p>University of Sri Jayewardenepura</p>
              <span>Nugegoda, Sri Lanka</span>
            </div>
          </article>
        </div>
      </section>

      <section
        className="section certifications-section"
        id="certifications"
      >
        <div className="content-width">
          <div className="section-heading reveal">
            <p className="eyebrow">Continuing to learn</p>
            <h2 className="section-title">Professional certifications.</h2>
          </div>
          <div className="certification-grid">
            {certifications.map((certification, index) => (
              <article className="credential-card reveal" key={certification}>
                <span className="credential-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="credential-content">
                  <p className="credential-label">Kore.ai · Experience Optimization</p>
                  <h3>{certification}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="content-width contact-inner reveal">
          <div>
            <p className="eyebrow">The next chapter</p>
            <h2 className="section-title">
              Have an idea?
              <br />
              Let&apos;s make it <em>matter.</em>
            </h2>
            <p className="section-copy">
              For opportunities, collaborations, or a good conversation about
              building useful products, feel free to reach out.
            </p>
          </div>
          <div className="contact-actions" role="group" aria-label="Contact options">
            <a
              className="contact-link"
              href="mailto:adeesha.kristhorubaduge@gmail.com"
            >
              <Mail className="contact-method-icon" size={18} aria-hidden="true" />
              <span className="contact-link-copy">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-value">
                  adeesha.kristhorubaduge@gmail.com
                </span>
              </span>
              <ArrowUpRight
                className="contact-link-arrow"
                size={17}
                aria-hidden="true"
              />
            </a>
            <a className="contact-link" href="tel:+16477209305">
              <Phone className="contact-method-icon" size={18} aria-hidden="true" />
              <span className="contact-link-copy">
                <span className="contact-link-label">Phone</span>
                <span className="contact-link-value">+1 (647) 720-9305</span>
              </span>
              <ArrowUpRight
                className="contact-link-arrow"
                size={17}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeProject} />
      )}
    </div>
  );
};

export default Hero;
