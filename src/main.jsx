import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, Linkedin, Github, Instagram, Lightbulb, Users, Code2, BookOpen, Compass, GraduationCap, BriefcaseBusiness, FlaskConical, Globe2 } from 'lucide-react';
import './styles.css';

const socialLinks = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gospel-agyemang-duah-44aa76426/', Icon: Linkedin },
  { label: 'GitHub', url: 'https://github.com/qwametwumasiagyemangduah-jpg', Icon: Github },
  { label: 'Instagram', url: 'https://www.instagram.com/qwame_twumasi08/', Icon: Instagram }
];

const projects = [
  {
    number: '01',
    title: 'Ministry Digital Platform',
    type: 'Web design & development · 2026',
    text: 'A multi-page digital platform created for the Ministry of Communications, Digital Technology and Innovations within Youth Parliament Ghana. The work focuses on presenting ministry information, updates and activities in a clear, accessible format.',
    contribution: 'Website design, content structure and front-end development.',
    url: 'https://mocypg.vercel.app/',
    linkLabel: 'Explore the platform'
  },
  {
    number: '02',
    title: 'JulietWrites',
    type: 'Web design & development · 2026',
    text: 'A dedicated online home for a faith-based poetry brand, bringing its writing and reflections together in a calm, readable digital experience.',
    contribution: 'Website design, page structure and front-end development.',
    url: 'https://julietwrites.vercel.app/',
    linkLabel: 'Visit JulietWrites'
  },
  {
    number: '03',
    title: 'Sankofa STEM Fellowship',
    type: 'Scientific research · 2026',
    text: 'A collaborative research experience with Team Alpha exploring bacteria found in the midgut of mosquito species.',
    contribution: 'Fellowship participant and research team collaborator.',
    url: null
  }
];

const timeline = [
  ['2026', 'Sankofa STEM Fellowship', 'Joined Team Alpha for collaborative research exploring bacteria found in the midgut of mosquito species.'],
  ['2026', 'Leadership Dairy Training Program', 'Took part in a leadership development programme organised by Youth Arise.'],
  ['2025–2026', 'SRC President · Ejisuman SHS', 'Served in student leadership, representing student concerns and helping coordinate school-community initiatives.'],
  ['2024–2025', 'Ideal Africa Challenge', 'Participated in an Africa-focused challenge inspired by the aspirations of AU Agenda 2063, reaching the final stage.']
];

const nav = [['Home','/'],['About','/about'],['Focus areas','/focus'],['Projects','/projects'],['Journey','/journey'],['Contact','/contact']];
const rawPath = window.location.pathname;
const path = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;

function Header() {
  const [open, setOpen] = React.useState(false);
  return <header className="header">
    <a className="brand" href="/" aria-label="Gospel Twumasi Agyemang Duah home"><img className="brand-logo" src="/gta-monogram.svg" alt="GTD monogram"/></a>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav show' : 'nav'} aria-label="Main navigation">
      {nav.map(([label,url]) => <a key={url} className={path === url ? 'active' : ''} href={url} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={16}/></a>
    </nav>
  </header>;
}

function Footer() {
  return <footer>
    <a className="brand" href="/" aria-label="Back to home"><img className="brand-logo" src="/gta-monogram.svg" alt="GTD monogram"/></a>
    <span>© {new Date().getFullYear()} Gospel Twumasi Agyemang Duah</span>
    <div className="social">{socialLinks.map(({label,url,Icon}) => <a key={label} href={url} aria-label={label} target="_blank" rel="noreferrer"><Icon/></a>)}</div>
  </footer>;
}

function PageIntro({number,label,title,sub}) {
  return <section className="page-intro"><p className="eyebrow">{number} / {label}</p><h1>{title}</h1><p>{sub}</p></section>;
}

function Home() {
  return <main>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span/> PERSONAL WEBSITE</p>
        <h1>Gospel Twumasi<br/><em>Agyemang Duah.</em></h1>
        <p className="lead">Leadership. Innovation. Public service.</p>
        <p className="intro">I am a Ghanaian student interested in leadership, technology, research and the role of thoughtful public service in shaping a better future. I enjoy learning, taking initiative and turning ideas into practical projects.</p>
        <div className="actions"><a className="button primary" href="/about">Discover my story <ArrowUpRight size={17}/></a><a className="text-link" href="/projects">Explore my work</a></div>
      </div>
      <div className="hero-art"><img className="hero-logo" src="/gta-monogram.svg" alt="Interwoven GTD initials in navy blue"/><div className="art-caption">Curiosity into contribution <span>↗</span></div></div>
      <div className="hero-foot"><span>BASED IN GHANA</span><span>EXPLORE THE SITE ↓</span></div>
    </section>
    <section className="home-overview">
      <p className="eyebrow">A QUICK INTRODUCTION</p>
      <h2>Learning, leading<br/><em>and building with purpose.</em></h2>
      <p>This site brings together the experiences, interests and projects that are shaping my journey.</p>
      <div className="overview-grid">
        <a href="/about"><Users/><h3>About me</h3><p>My background, values and what motivates me.</p><ArrowUpRight/></a>
        <a href="/focus"><Compass/><h3>Focus areas</h3><p>The fields and ideas I am curious about.</p><ArrowUpRight/></a>
        <a href="/projects"><Code2/><h3>Selected work</h3><p>Digital projects and collaborative research.</p><ArrowUpRight/></a>
      </div>
    </section>
    <section className="home-highlights">
      <div><p className="eyebrow">CURRENT CHAPTER</p><h2>Experience is built<br/><em>one step at a time.</em></h2></div>
      <div className="highlight-list">
        <p><GraduationCap/><span><strong>Education</strong>General Science · Ejisuman SHS</span></p>
        <p><Users/><span><strong>Leadership</strong>SRC President · 2025–2026</span></p>
        <p><FlaskConical/><span><strong>Research</strong>Sankofa STEM Fellowship · 2026</span></p>
      </div>
    </section>
  </main>;
}

function About() {
  return <main className="inner-page about-page">
    <PageIntro number="01" label="ABOUT" title={<>The person behind<br/><em>the projects.</em></>} sub="A student, builder and curious learner interested in leadership, science, technology and public service."/>
    <section className="about-lead">
      <div className="about-lead-mark"><img src="/gta-monogram.svg" alt="GTD monogram"/></div>
      <div><p className="eyebrow">MY STORY</p><h2>Learning to turn<br/><em>initiative into impact.</em></h2>
        <p>I am Gospel Twumasi Agyemang Duah, a Ghanaian student with a curiosity about how people, ideas and institutions shape the world around us. My journey so far has been shaped by education, student leadership, research and building digital projects.</p>
        <p>I believe growth comes from staying curious, taking responsibility and being willing to do the work. I am still learning, and this website is a record of that process — the experiences, projects and ideas that are shaping what comes next.</p>
      </div>
    </section>
    <section className="about-facts">
      <article><span>01 / EDUCATION</span><h3>Science and discovery</h3><p>My academic background is in General Science at Ejisuman Senior High School. It has helped develop my interest in asking questions, understanding evidence and solving problems.</p></article>
      <article><span>02 / LEADERSHIP</span><h3>Service and responsibility</h3><p>As SRC President at Ejisuman SHS during 2025–2026, I gained experience in student representation, coordinating initiatives and working with people to address shared concerns.</p></article>
      <article><span>03 / BUILDING</span><h3>Technology and research</h3><p>I have explored digital creation through website projects and taken part in collaborative scientific research through the Sankofa STEM Fellowship.</p></article>
    </section>
    <section className="content-panel about-beliefs"><p className="eyebrow">WHAT I VALUE</p><h2>Curiosity. Responsibility.<br/><em>Meaningful contribution.</em></h2><p>I am interested in the connections between science, technology, leadership and public service. I want to keep learning across these fields and understand how good ideas can become useful work for people and communities.</p><a className="button primary" href="/projects">Explore my work <ArrowUpRight size={16}/></a></section>
  </main>;
}

function Focus() {
  const items = [[Users,'Leadership','Student leadership, administration and community engagement.'],[Code2,'Technology','Building useful digital experiences and exploring how technology can solve problems.'],[Lightbulb,'Research & ideas','Scientific curiosity, learning and evidence-informed thinking.'],[BookOpen,'Public service','Interest in institutions, policy and meaningful civic contribution.']];
  return <main className="inner-page"><PageIntro number="02" label="FOCUS AREAS" title={<>What drives my <em>curiosity.</em></>} sub="A set of interests that guide what I learn, build and contribute to."/><section className="content-panel"><div className="focus-grid">{items.map(([Icon,title,desc])=><article key={title}><Icon/><h3>{title}</h3><p>{desc}</p></article>)}</div></section><section className="content-panel soft"><p className="eyebrow">AN OPEN JOURNEY</p><h2>Learning across<br/><em>disciplines.</em></h2><p>These interests are connected by a common question: how can knowledge and initiative be turned into practical value for people and communities?</p></section></main>;
}

function Projects() {
  return <main className="inner-page">
    <PageIntro number="03" label="PROJECTS & EXPERIENCE" title={<>Ideas made <em>practical.</em></>} sub="A selection of digital work and research experiences. Each project represents an opportunity to learn, collaborate and build."/>
    <section className="content-panel"><div className="project-list">{projects.map(p=><article className="project project-card" key={p.title}>
      <span className="project-no">{p.number}</span>
      <div><small>{p.type}</small><h3>{p.title}</h3><p>{p.text}</p><p className="project-contribution"><strong>Contribution:</strong> {p.contribution}</p>{p.url ? <a className="project-link" href={p.url} target="_blank" rel="noreferrer">{p.linkLabel} <ArrowUpRight size={15}/></a> : <span className="project-status">Collaborative research experience</span>}</div>
    </article>)}</div></section>
    <section className="content-panel soft"><p className="eyebrow">WORK IN PROGRESS</p><h2>Keep learning.<br/><em>Keep building.</em></h2><p>This portfolio will grow as new projects are completed and current work develops.</p></section>
  </main>;
}

function Journey() {
  return <main className="inner-page"><PageIntro number="04" label="THE JOURNEY" title={<>A journey still <em>unfolding.</em></>} sub="Selected milestones in education, leadership, research and collaboration."/>
    <section className="content-panel"><div className="timeline">{timeline.map(([year,title,desc])=><article key={title}><span>{year}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></section>
    <section className="journey-note"><div><p className="eyebrow">LOOKING AHEAD</p><h2>Still learning.<br/><em>Still becoming.</em></h2></div><p>The next chapter will be shaped by new challenges, people, ideas and opportunities to contribute. I intend to keep building skills, seeking knowledge and putting what I learn to useful work.</p></section>
  </main>;
}

function Contact() {
  return <main className="inner-page"><PageIntro number="05" label="CONTACT" title={<>Let's start a <em>conversation.</em></>} sub="For professional enquiries, collaborations or thoughtful conversations, connect with me through the platforms below."/>
    <section className="content-panel contact-section"><div className="contact-intro"><p className="eyebrow">CONNECT WITH ME</p><h2>Good conversations<br/><em>can lead to good work.</em></h2><p>I'm open to connecting with people who are interested in leadership, technology, research, education and public service.</p></div>
      <div className="contact-links">{socialLinks.map(({label,url,Icon})=><a key={label} href={url} target="_blank" rel="noreferrer"><Icon/><span><strong>{label}</strong><small>{label === 'Instagram' ? '@qwame_twumasi08' : label === 'GitHub' ? 'Projects and code' : 'Professional profile'}</small></span><ArrowUpRight/></a>)}</div>
    </section>
  </main>;
}

function App() {
  const pages = {"/":Home,"/about":About,"/focus":Focus,"/projects":Projects,"/journey":Journey,"/contact":Contact};
  const Page = pages[path];
  React.useEffect(() => {
    const titles = {'/':'Gospel Twumasi Agyemang Duah | Personal Website','/about':'About | Gospel Twumasi Agyemang Duah','/focus':'Focus Areas | Gospel Twumasi Agyemang Duah','/projects':'Projects | Gospel Twumasi Agyemang Duah','/journey':'Journey | Gospel Twumasi Agyemang Duah','/contact':'Contact | Gospel Twumasi Agyemang Duah'};
    document.title = titles[path] || 'Page Not Found | Gospel Twumasi Agyemang Duah';
    const descriptions = {'/':'Personal website of Gospel Twumasi Agyemang Duah, a Ghanaian student interested in leadership, technology, research and public service.','/about':'Learn about Gospel Twumasi Agyemang Duah, his education, interests and approach to leadership and learning.','/focus':'Explore the interests of Gospel Twumasi Agyemang Duah: leadership, technology, research and public service.','/projects':'Explore digital projects and research experiences by Gospel Twumasi Agyemang Duah.','/journey':'Selected education, leadership, research and collaboration milestones in the journey of Gospel Twumasi Agyemang Duah.','/contact':'Connect with Gospel Twumasi Agyemang Duah through LinkedIn, GitHub and Instagram.'};
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', descriptions[path] || 'Personal website of Gospel Twumasi Agyemang Duah.');
  }, []);
  return <><Header/>{Page ? <Page/> : <main className="inner-page"><PageIntro number="404" label="PAGE NOT FOUND" title={<>This page isn't <em>here.</em></>} sub="The page may have moved or the address may be incorrect."/><a className="button primary" href="/">Return home <ArrowUpRight size={16}/></a></main>}<Footer/></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
