'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
    ArrowLeft, ArrowRight, ArrowUpRight, DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo,
    MapPin, X, ArrowUp, Stethoscope, Compass, MoonStars, Plant, Sun, Moon,
    Brain, PenNib, DeviceMobile, Code, Eye, Graph, Cpu, GridFour, Function as FunctionIcon,
    ChartScatter, FigmaLogo, BezierCurve, Atom, RocketLaunch, TerminalWindow, BracketsCurly, Database
} from '@phosphor-icons/react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { projects, timelineEntries, cvPath, pdfPath } from './content';
import PillNav from './PillNav';
import CardSwap, { Card } from './CardSwap';
import AgentRelay from './AgentRelay';
import OrbitImages from './OrbitImages';
import SourceStack from './SourceStack';

gsap.registerPlugin(useGSAP);
const linkedin = 'https://www.linkedin.com/in/jad-abyanza-fauzan-8b26ba288/';
const github = 'https://github.com/jadabyanza24';
const email = 'jad.fauzan@binus.ac.id';

const sectionItems = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
];

const navItems = [
    ...sectionItems,
    { label: 'Download CV', href: cvPath, icon: <DownloadSimple size={15} weight="bold"/>, ariaLabel: 'Download CV' }
];

function NavLink({ href, children, ...props }) {
    return <a href={href} download={href === cvPath ? true : undefined} {...props}>{children}</a>;
}

function Header({ dark, onToggleTheme, activeHref, onSelectHref }) {
    return <header>
        <div className="wrap header-bar">
            <PillNav
                logo={<span className="pill-brand">J<span>.</span></span>}
                logoAlt="Jad Abyanza Fauzan"
                logoHref="#top"
                items={navItems}
                activeHref={activeHref}
                onItemClick={item => {
                    if (item.href?.startsWith('#')) onSelectHref(item.href);
                }}
                linkComponent={NavLink}
                theme={dark ? 'dark' : 'light'}
                itemStyle="pill"
                hoverEffect="fill"
                indicator="dot"
                surface="glass"
                highlightColor={dark ? '#5c8dff' : '#2459df'}
                highlightTextColor="#ffffff"
                ariaLabel="Main navigation"
            />
            <button
                type="button"
                className="theme-toggle"
                data-dark={dark ? '' : undefined}
                aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={dark}
                onClick={onToggleTheme}
            >
                <span className="theme-toggle__icon theme-toggle__sun" aria-hidden="true">
                    <Sun size={18} weight="duotone"/>
                </span>
                <span className="theme-toggle__icon theme-toggle__moon" aria-hidden="true">
                    <Moon size={18} weight="duotone"/>
                </span>
            </button>
        </div>
    </header>;
}

function NotionRail({ activeHref, onSelectHref }) {
    return <aside className="notion-rail" aria-label="Page sections">
        <div className="notion-rail__ticks" aria-hidden="true">
            {sectionItems.map(item => (
                <span
                    key={item.href}
                    className={`notion-rail__tick${activeHref === item.href ? ' active' : ''}`}
                />
            ))}
        </div>
        <nav className="notion-rail__menu" aria-label="Quick navigation">
            {sectionItems.map(item => (
                <a
                    key={item.href}
                    href={item.href}
                    className={`notion-rail__link${activeHref === item.href ? ' active' : ''}`}
                    aria-current={activeHref === item.href ? 'page' : undefined}
                    onClick={() => onSelectHref(item.href)}
                >
                    <span className="notion-rail__dot" aria-hidden="true"/>
                    {item.label}
                </a>
            ))}
        </nav>
    </aside>;
}

const projectIcons = {
    'clarity-ai': Stethoscope,
    'lost-findings': Compass,
    'dozzie': MoonStars,
    'volumemate': Plant
};

function Projects({ dark }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [selected, setSelected] = useState(null);
    const swapRef = useRef(null);
    const active = projects[activeIndex] ?? projects[0];

    return <section id="projects" className="wrap block">
        <div className="row heading">
            <h2>Selected projects</h2>
            <a href={pdfPath} target="_blank" rel="noreferrer">Portfolio PDF <ArrowUpRight size={17}/></a>
        </div>
        <div className="projects-stage">
            <div className="project-info">
                <span className="project-meta">{String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} · {active.year}</span>
                <h3>{active.title}</h3>
                <p className="project-sub">{active.subtitle}</p>
                <p>{active.summary}</p>
                <div className="project-actions">
                    <button type="button" className="primary" onClick={() => setSelected(active)}>View details</button>
                    <a href={active.link} target="_blank" rel="noreferrer">
                        {active.link.startsWith('https://github.com/') ? 'GitHub' : 'Presentation'} <ArrowUpRight size={17}/>
                    </a>
                </div>
                <div className="project-nav">
                    <button type="button" className="icon-btn" aria-label="Previous project" onClick={() => swapRef.current?.prev()}>
                        <ArrowLeft size={18}/>
                    </button>
                    <button type="button" className="icon-btn" aria-label="Next project" onClick={() => swapRef.current?.next()}>
                        <ArrowRight size={18}/>
                    </button>
                </div>
            </div>
            <div className="swap-wrap">
                <CardSwap
                    ref={swapRef}
                    theme={dark ? 'dark' : 'light'}
                    width={400}
                    height={260}
                    cardDistance={46}
                    verticalDistance={48}
                    autoplay={false}
                    onChange={setActiveIndex}
                    onCardClick={index => {
                        if (index === activeIndex) setSelected(projects[index]);
                    }}
                >
                    {projects.map(project => {
                        const Icon = projectIcons[project.id] ?? Compass;
                        return (
                            <Card key={project.id} className={`swap-project ${project.id}`}>
                                <div className="swap-project__top">
                                    <span className="swap-project__icon" aria-hidden="true">
                                        <Icon size={22} weight="duotone"/>
                                    </span>
                                    <span className="swap-project__year">{project.year}</span>
                                </div>
                                <div className="swap-project__body">
                                    <span className="swap-project__title">{project.title}</span>
                                    <span className="swap-project__desc">{project.subtitle}</span>
                                </div>
                            </Card>
                        );
                    })}
                </CardSwap>
            </div>
        </div>
        <Dialog.Root open={Boolean(selected)} onOpenChange={open => { if (!open) setSelected(null); }}>
            <Dialog.Portal>
                <Dialog.Overlay className="overlay">
                    {selected && <Dialog.Content className="sheet">
                        <div className="row">
                            <Dialog.Title>{selected.title}</Dialog.Title>
                            <Dialog.Close aria-label="Close project"><X size={22}/></Dialog.Close>
                        </div>
                        <Dialog.Description>{selected.summary}</Dialog.Description>
                        <p><b>My role:</b> {selected.role}<br/>{selected.type} · {selected.year}</p>
                        <div className="gallery">{selected.images.map(img => <Image key={img.src} {...img}/>)}</div>
                        <h3>{selected.detailLabel}</h3>
                        {selected.details.map(note => <p key={note}>{note}</p>)}
                        <a href={selected.link} target="_blank" rel="noreferrer">{selected.linkLabel} <ArrowUpRight/></a>
                    </Dialog.Content>}
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    </section>;
}

const experienceFilters = ['All', 'Organization', 'Volunteer'];

function Experience({ dark }) {
    const [filter, setFilter] = useState('All');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const timelineRef = useRef(null);

    const entries = filter === 'All'
        ? timelineEntries
        : timelineEntries.filter(entry => entry.category === filter);
    const orbitEntries = entries.filter(entry => entry.image);
    const orbitImages = orbitEntries.map(entry => ({
        src: entry.image.src,
        alt: entry.image.alt,
        title: entry.title,
        subtitle: entry.period,
        position: entry.image.position,
        current: Boolean(entry.featured || /present/i.test(entry.period))
    }));
    const active = orbitEntries[selectedIndex] ?? orbitEntries[0];
    const activeIsCurrent = Boolean(active && (active.featured || /present/i.test(active.period)));

    useEffect(() => {
        const root = timelineRef.current;
        if (!root) return undefined;
        const nodes = Array.from(root.querySelectorAll('.exp-item'));
        if (!nodes.length) return undefined;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduce || typeof IntersectionObserver === 'undefined') {
            nodes.forEach(node => node.setAttribute('data-visible', ''));
            return undefined;
        }
        const observer = new IntersectionObserver(
            list => {
                list.forEach(item => {
                    if (item.isIntersecting) {
                        item.target.setAttribute('data-visible', '');
                        observer.unobserve(item.target);
                    }
                });
            },
            { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
        );
        nodes.forEach(node => observer.observe(node));
        return () => observer.disconnect();
    }, [filter]);

    return <section id="experience" className="wrap block">
        <div className="row heading exp-heading">
            <h2>Experience</h2>
            <div className="filter-pills" role="tablist" aria-label="Filter experience">
                {experienceFilters.map(name => (
                    <button
                        key={name}
                        type="button"
                        role="tab"
                        aria-selected={filter === name}
                        className={filter === name ? 'active' : ''}
                        onClick={() => {
                            setFilter(name);
                            setSelectedIndex(0);
                        }}
                    >
                        {name}
                    </button>
                ))}
            </div>
        </div>
        <div className="orbit-stage">
            <OrbitImages
                key={filter}
                images={orbitImages}
                shape="ellipse"
                baseWidth={1600}
                radiusX={680}
                radiusY={245}
                rotation={-4}
                itemSize={98}
                itemRadius={16}
                depth={0.58}
                shadow={0.35}
                hoverScale={1.08}
                snap
                snapInterval={2400}
                showPath
                pathColor={dark ? 'rgba(92, 141, 255, 0.28)' : 'rgba(36, 89, 223, 0.2)'}
                onFrontChange={setSelectedIndex}
                onItemClick={index => setSelectedIndex(index)}
                centerContent={active && (
                    <div key={active.title} className="orbit-center-card">
                        <span className={`project-meta${activeIsCurrent ? ' is-current' : ''}`}>
                            {activeIsCurrent && <span className="orbit-live-dot" aria-hidden="true"/>}
                            {active.category} · {active.period}
                        </span>
                        <h3>{active.title}</h3>
                        <p>{active.place}{active.detail && ` · ${active.detail}`}</p>
                    </div>
                )}
            />
        </div>
        <ol key={filter} ref={timelineRef} className="exp-timeline">
            {entries.map(entry => {
                const isCurrent = Boolean(entry.featured || /present/i.test(entry.period));
                return (
                    <li key={entry.title} className={`exp-item${isCurrent ? ' exp-item--current' : ''}`}>
                        <span className="exp-node" aria-hidden="true"/>
                        <div className="exp-card">
                            {entry.image && (
                                <div className="exp-card__photo">
                                    <Image
                                        src={entry.image.src}
                                        alt={entry.image.alt}
                                        fill
                                        sizes="(max-width:860px) 85vw, 320px"
                                        style={entry.image.position ? { objectPosition: entry.image.position } : undefined}
                                    />
                                </div>
                            )}
                            <div className="exp-card__body">
                                <span className={`exp-card__meta${isCurrent ? ' is-current' : ''}`}>
                                    {isCurrent && <span className="orbit-live-dot" aria-hidden="true"/>}
                                    {entry.category} · {entry.period}
                                </span>
                                <h3>{entry.title}</h3>
                                <p>{entry.place}{entry.detail && ` · ${entry.detail}`}</p>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ol>
    </section>;
}

const skillGroups = [
    {
        id: 'ml',
        name: 'ML & Data Science',
        task: 'Vision & Deep Learning',
        color: '#2459df',
        icon: <Brain size={20} weight="duotone"/>,
        description: 'Building computer vision, deep learning, and statistical modeling pipelines.',
        skills: [
            { name: 'Computer Vision', icon: Eye },
            { name: 'Deep Learning', icon: Graph },
            { name: 'TensorFlow', icon: Cpu },
            { name: 'NumPy', icon: GridFour },
            { name: 'SciPy', icon: FunctionIcon },
            { name: 'scikit-learn', icon: ChartScatter }
        ]
    },
    {
        id: 'design',
        name: 'UI/UX & Design',
        task: 'Interfaces & Vector',
        color: '#655299',
        icon: <PenNib size={20} weight="duotone"/>,
        description: 'Designing product interfaces, visual systems, and vector illustrations.',
        skills: [
            { name: 'Figma', icon: FigmaLogo },
            { name: 'Adobe Illustrator', icon: BezierCurve }
        ]
    },
    {
        id: 'mobile',
        name: 'Mobile Dev',
        task: 'Cross-Platform Apps',
        color: '#17695d',
        icon: <DeviceMobile size={20} weight="duotone"/>,
        description: 'Shipping responsive cross-platform mobile applications from prototype to release.',
        skills: [
            { name: 'React Native', icon: Atom },
            { name: 'Expo', icon: RocketLaunch }
        ]
    },
    {
        id: 'languages',
        name: 'Core Languages',
        task: 'Programming & Queries',
        color: '#935226',
        icon: <Code size={20} weight="duotone"/>,
        description: 'Core programming languages and relational database querying.',
        skills: [
            { name: 'Python', icon: TerminalWindow },
            { name: 'C', icon: BracketsCurly },
            { name: 'SQL', icon: Database }
        ]
    }
];

function Skills() {
    const [activeId, setActiveId] = useState(skillGroups[0].id);
    const active = skillGroups.find(group => group.id === activeId) ?? skillGroups[0];

    return <section id="skills" className="wrap block">
        <div className="row heading">
            <h2>Skills</h2>
        </div>
        <div className="skills-stage">
            <div className="relay-wrap">
                <AgentRelay
                    agents={skillGroups}
                    value={activeId}
                    onChange={setActiveId}
                    label="Skills"
                    width={420}
                    spacing={12}
                />
            </div>
            <div className="skills-panel" style={{ '--skill-tint': active.color }}>
                <span className="project-meta">{active.task}</span>
                <h3>{active.name}</h3>
                <p>{active.description}</p>
                <div className="skill-chips">
                    {active.skills.map(skill => {
                        const Icon = skill.icon;
                        return (
                            <div key={skill.name} className="skill-chip">
                                <span className="skill-chip__icon" aria-hidden="true">
                                    <Icon size={18} weight="duotone"/>
                                </span>
                                <span>{skill.name}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    </section>;
}

const contactSources = [
    {
        publisher: 'Email',
        title: email,
        href: `mailto:${email}`,
        excerpt: 'Best for project inquiries, internships, and research collaborations.',
        color: '#2459df',
        icon: <EnvelopeSimple size={16} weight="fill" color="#ffffff"/>
    },
    {
        publisher: 'LinkedIn',
        title: 'Jad Abyanza Fauzan',
        href: linkedin,
        excerpt: 'Connect for experience updates, organization work, and networking.',
        color: '#0a66c2',
        icon: <LinkedinLogo size={16} weight="fill" color="#ffffff"/>
    },
    {
        publisher: 'GitHub',
        title: '@jadabyanza24',
        href: github,
        excerpt: 'Explore repositories, machine learning experiments, and app builds.',
        color: '#18181b',
        icon: <GithubLogo size={16} weight="fill" color="#ffffff"/>
    }
];

export default function Portfolio() {
    const intro = useRef(null);
    const [dark, setDark] = useState(false);
    const [activeHref, setActiveHref] = useState('#about');

    useEffect(() => {
        const saved = window.localStorage.getItem('theme');
        if (saved === 'dark') {
            setDark(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }, []);

    useEffect(() => {
        const ids = sectionItems.map(item => item.href.slice(1));
        const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
        if (!sections.length) return undefined;

        const update = () => {
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
            if (atBottom) {
                setActiveHref(`#${sections[sections.length - 1].id}`);
                return;
            }
            const threshold = Math.min(220, window.innerHeight * 0.35);
            let current = sections[0].id;
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= threshold) current = section.id;
            }
            setActiveHref(`#${current}`);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    const toggleTheme = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
        window.localStorage.setItem('theme', next ? 'dark' : 'light');
    };

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.from('.photo img', { scale: 1.1, duration: 1, ease: 'power3.out' });
            gsap.from('.signature', { clipPath: 'inset(0 100% 0 0)', delay: .22, duration: .65, ease: 'power2.out' });
        });
        return () => media.revert();
    }, { scope: intro });

    return <>
        <div id="top"/>
        <Header dark={dark} onToggleTheme={toggleTheme} activeHref={activeHref} onSelectHref={setActiveHref}/>
        <NotionRail activeHref={activeHref} onSelectHref={setActiveHref}/>
        <main>
            <section id="about" ref={intro} className="wrap intro">
                <div>
                    <div className="location"><MapPin size={18}/> Tangerang, Indonesia</div>
                    <h1>Jad Abyanza Fauzan<span>.</span></h1>
                    <p>I’m a Computer Science student at <b>BINUS University</b> focused on <b>machine learning</b> and <b>UI/UX design</b>. I also lead research and development at HIMTI BINUS.</p>
                    <div className="actions">
                        <a href={`mailto:${email}`} className="primary"><EnvelopeSimple size={21}/>Get in touch</a>
                        <a href={github} aria-label="GitHub"><GithubLogo size={27} weight="fill"/></a>
                        <a href={linkedin} aria-label="LinkedIn"><LinkedinLogo size={27} weight="fill"/></a>
                    </div>
                </div>
                <div className="photo">
                    <Image src="/assets/jad-portrait.png" alt="Jad Abyanza Fauzan" fill sizes="(max-width:700px) 155px, 360px" priority/>
                    <span className="signature" aria-hidden="true">Jad Abyanza</span>
                </div>
            </section>
            <Projects dark={dark}/>
            <Experience dark={dark}/>
            <Skills/>
            <section className="wrap block contact-section" id="contact">
                <div className="contact-stage">
                    <div>
                        <h2>Get in touch</h2>
                        <p className="contact-sub">Open to internships, research collaborations, and product design projects.</p>
                    </div>
                    <SourceStack
                        sources={contactSources}
                        label="Contacts"
                        defaultOpen={false}
                        defaultIndex={0}
                        iconSize={32}
                        overlap={9}
                        showExcerpt
                        newTab
                        surfaceColor={dark ? '#191c26' : '#f2f3f6'}
                        color={dark ? '#f3f4f8' : '#14171e'}
                        width={360}
                        radius={22}
                    />
                </div>
            </section>
        </main>
        <footer className="wrap row">Jad Abyanza Fauzan<a href="#top">Back to top <ArrowUp/></a></footer>
    </>;
}
