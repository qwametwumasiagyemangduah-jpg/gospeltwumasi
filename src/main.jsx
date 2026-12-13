import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, Linkedin, Github, Instagram, Lightbulb, Users, Code2, BookOpen, Compass, GraduationCap, BriefcaseBusiness, FlaskConical, Globe2, Award, HeartHandshake } from 'lucide-react';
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
    text: 'I worked on a website for the Ministry of Communications, Digital Technology and Innovations within Youth Parliament Ghana. It brings ministry information, announcements and activities together in one place.',
    contribution: 'Website design, content structure and front-end development.',
    url: 'https://mocypg.vercel.app/',
    linkLabel: 'Explore the platform'
  },
  {
    number: '02',
    title: 'JulietWrites',
    type: 'Web design & development · 2026',
    text: 'A website for JulietWrites, a faith-based poetry project. It gives the poems a place to be read and shared online.',
    contribution: 'Website design, page structure and front-end development.',
    url: 'https://julietwrites.vercel.app/',
    linkLabel: 'Visit JulietWrites'
  },
  {
    number: '03',
    title: 'Sankofa STEM Fellowship',
    type: 'Scientific research · 2026',
    text: 'As part of Team Alpha, I took part in research into bacteria found in the midgut of mosquitoes.',
    contribution: 'Research team member.',
    url: null
  }
];

const timeline = [
  ['2026–2027', 'Online Diploma in Computer Science · Nexford University', 'Currently studying online for a Diploma in Computer Science, with the programme expected to run until April 2027.'],
  ['2026', 'Sankofa STEM Fellowship', 'Joined Team Alpha to study bacteria found in the midgut of mosquitoes.'],
  ['2026', 'Leadership Dairy Training Program', 'Participated in a leadership programme organised by Youth Arise.'],
  ['2025–2026', 'SRC President · Ejisuman SHS', 'Served as SRC President, representing students and helping organise school activities.'],
  ['2026', 'Ideal Africa Challenge', "Took part in the Ideal Africa Challenge, which was based on the goals of the African Union's Agenda 2063. I reached the final stage."],
  ['2026', 'Director, General Administration · Youth Parliament Ghana', 'Serving within the Ministry of Communications, Digital Technology and Innovations in Youth Parliament Ghana.']
];

const nav = [['Home','/'],['About','/about'],['Experience','/experience'],['Interests','/interests'],['Projects','/projects'],['Contact','/contact']];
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

function PageIntro({number,label,title,sub,photo}) {
  return <section className={photo ? `page-intro ${photo}` : 'page-intro'}><p className="eyebrow">{number} / {label}</p><h1>{title}</h1><p>{sub}</p></section>;
}

function Home() {
  return <main>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span/> PERSONAL WEBSITE</p>
        <h1>Gospel Twumasi<br/><em>Agyemang Duah.</em></h1>
        <p className="lead">Leadership. Innovation. Public service.</p>
        <p className="intro">I am a Ghanaian student driven by curiosity, leadership and a desire to make a meaningful contribution to society. My interests span technology, scientific research, governance and public service. Through leadership roles, collaborative projects and continuous learning, I am building the knowledge and experience to turn ideas into meaningful action.</p>
        <div className="actions"><a className="button primary" href="/about">Discover my story <ArrowUpRight size={17}/></a><a className="text-link" href="/projects">Explore my work</a></div>
      </div>
      <div className="hero-art"><img className="hero-logo" src="/gta-monogram.svg" alt="Interwoven GTD initials in navy blue"/><div className="art-caption">Learning by doing <span>↗</span></div></div>
      <div className="hero-foot"><span>BASED IN GHANA</span><span>EXPLORE THE SITE ↓</span></div>
    </section>
    <section className="home-overview">
      <p className="eyebrow">A LITTLE ABOUT ME</p>
      <h2>Learning, leading<br/><em>and getting things done.</em></h2>
      <p>Here you can find out more about me, the work I have done and the things I am interested in.</p>
      <div className="overview-grid">
        <a href="/about"><Users/><h3>About me</h3><p>My background and interests.</p><ArrowUpRight/></a>
        <a href="/interests"><Compass/><h3>Interests & ideas</h3><p>The subjects I want to learn more about.</p><ArrowUpRight/></a>
        <a href="/projects"><Code2/><h3>Selected work</h3><p>Digital projects and collaborative research.</p><ArrowUpRight/></a>
      </div>
    </section>
    <section className="home-highlights">
      <div><p className="eyebrow">AT A GLANCE</p><h2>A few things<br/><em>I've been involved in.</em></h2></div>
      <div className="highlight-list">
        <p><GraduationCap/><span><strong>Current studies</strong>Diploma in Computer Science · Nexford University</span></p>
        <p><Users/><span><strong>Leadership</strong>SRC President · 2025–2026</span></p>
        <p><BriefcaseBusiness/><span><strong>Youth Parliament Ghana</strong>Director, General Administration</span></p>
        <p><FlaskConical/><span><strong>Research</strong>Sankofa STEM Fellowship · 2026</span></p>
      </div>
    </section>
  </main>;
}

function About() {
  return <main className="inner-page about-page">
    <PageIntro number="01" label="ABOUT" title={<>A little<br/><em>about me.</em></>} sub="A Ghanaian student interested in leadership, science, technology and public service."/>
    <section className="about-lead">
      <div className="about-lead-mark"><img src="/gta-monogram.svg" alt="GTD monogram"/></div>
      <div><p className="eyebrow">MY STORY</p><h2>What I've learned<br/><em>from getting involved.</em></h2>
        <p>I am Gospel Twumasi Agyemang Duah, a Ghanaian student. At school and outside the classroom, I have taken part in student leadership, research and website projects. These experiences have helped me learn how to work with others, take responsibility and approach new challenges.</p>
        <p>I have a lot more to learn, but I value being involved, asking questions and following through on the work I take on. This website brings together some of the things I have done so far.</p>
      </div>
    </section>
    <section className="about-facts">
      <article><span>01 / EDUCATION</span><h3>My studies</h3><p>I am currently studying online for a Diploma in Computer Science at Nexford University, with the programme expected to run until April 2027. Before this, I studied General Science at Ejisuman Senior High School.</p></article>
      <article><span>02 / LEADERSHIP</span><h3>Service and responsibility</h3><p>As SRC President at Ejisuman SHS during 2025–2026, I represented students, helped organise school activities and worked with others on issues raised by the student body.</p></article>
      <article><span>03 / BUILDING</span><h3>Technology and research</h3><p>I have built websites and joined a research team through the Sankofa STEM Fellowship.</p></article>
    </section>
    <section className="content-panel about-beliefs"><p className="eyebrow">WHAT MATTERS TO ME</p><h2>Learning. Responsibility.<br/><em>Doing useful work.</em></h2><p>I want to keep learning about science, technology, leadership and public service, and find ways to put that knowledge to use.</p><a className="button primary" href="/projects">Explore my work <ArrowUpRight size={16}/></a></section>
  </main>;
}


function Education() {
  return <main className="inner-page">
    <PageIntro number="02" label="EDUCATION" title={<>Where I'm<br/><em>studying.</em></>} sub="My current studies and the school I attended before university."/>
    <section className="content-panel"><div className="education-list">
      <article><span className="education-date">2026 – April 2027</span><div><p className="eyebrow">CURRENT STUDIES</p><h2>Online Diploma in Computer Science</h2><h3>Nexford University</h3><p>I am studying online for a Diploma in Computer Science. My programme is expected to run until April 2027.</p></div></article>
      <article><span className="education-date">PREVIOUS EDUCATION</span><div><p className="eyebrow">SECONDARY SCHOOL</p><h2>General Science</h2><h3>Ejisuman Senior High School</h3><p>This is where I completed my secondary education before moving on to my current studies.</p></div></article>
    </div></section>
  </main>;
}

function Skills() {
  const areas = [
    ['HTML & CSS','Used to structure web pages and build their layouts and visual presentation.'],
    ['JavaScript','Working with JavaScript to add behaviour and interactivity to websites.'],
    ['React','Used with Vite to build the pages and components of my personal and project websites.'],
    ['GitHub & Vercel','Used to manage website code, publish projects and deploy updates.'],
    ['Website design','Planning page layouts, organising content and making websites work across phone and desktop screens.'],
    ['Research and teamwork','Took part in collaborative research through the Sankofa STEM Fellowship as a member of Team Alpha.']
  ];
  return <main className="inner-page">
    <PageIntro number="03" label="SKILLS & EXPERIENCE" title={<>Things I've<br/><em>worked on.</em></>} sub="A look at the areas where I have gained practical experience and what I am continuing to learn."/>
    <section className="content-panel"><div className="skills-grid">{areas.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><h2>{title}</h2><p>{desc}</p></article>)}</div><p className="skills-note">These are tools and technologies I have worked with while building websites and learning Computer Science. I am continuing to develop my knowledge and practical experience.</p></section>
  </main>;
}

function Focus() {
  const items = [[Users,'Leadership','Student leadership, administration and community engagement.'],[Code2,'Technology','Building useful digital experiences and exploring how technology can solve problems.'],[Lightbulb,'Research & ideas','Science, research and learning how to assess evidence.'],[BookOpen,'Public service','An interest in how public institutions work and how decisions affect people.']];
  return <main className="inner-page"><PageIntro number="02" label="FOCUS AREAS" photo="photo-lab-team" title={<>What I'm<br/><em>interested in.</em></>} sub="The areas I spend time learning about and working in."/><section className="content-panel"><div className="focus-grid">{items.map(([Icon,title,desc])=><article key={title}><Icon/><h3>{title}</h3><p>{desc}</p></article>)}</div></section><section className="content-panel soft"><p className="eyebrow">AN OPEN JOURNEY</p><h2>Learning across<br/><em>disciplines.</em></h2><p>I am interested in how these areas overlap and how the skills I gain in one can help me in another.</p></section></main>;
}


function Achievements() {
  const items = [
    {year:'2025–2026', category:'STUDENT LEADERSHIP', title:'SRC President · Ejisuman SHS', text:'Served as SRC President, representing a student community of around 3,500 and helping address student concerns and organise school activities.', detail:'Worked with students and school stakeholders on initiatives to improve student life and address concerns raised by the student body.'},
    {year:'2026', category:'SCIENCE & RESEARCH', title:'Sankofa STEM Fellowship', text:'Selected to take part in the Sankofa STEM Fellowship and joined Team Alpha.', detail:'Collaborated on research exploring bacteria found in the midgut of mosquitoes.'},
    {year:'2026', category:'PAN-AFRICAN IDEAS', title:'Ideal Africa Challenge', text:'Reached the final stage of the Ideal Africa Challenge, a programme inspired by the African Union’s Agenda 2063.', detail:'The experience gave me an opportunity to engage with ideas about Africa’s future and development.'},
    {year:'2026', category:'YOUTH PARLIAMENT GHANA', title:'Director, General Administration', text:'Serving in the Ministry of Communications, Digital Technology and Innovations within Youth Parliament Ghana.', detail:'The role focuses on general administration and supporting the ministry’s work.'},
    {year:'2026', category:'LEADERSHIP DEVELOPMENT', title:'Leadership Dairy Training Program', text:'Participated in the Leadership Dairy Training Program organised by Youth Arise.', detail:'An opportunity to strengthen my understanding of leadership, responsibility and working with others.'}
  ];
  return <main className="inner-page achievements-page">
    <PageIntro number="04" label="ACHIEVEMENTS & IMPACT" title={<>Work, service<br/><em>and milestones.</em></>} sub="A record of some of the responsibilities, programmes and experiences that have shaped my journey so far."/>
    <section className="content-panel achievements-intro">
      <p className="eyebrow">BEYOND THE CLASSROOM</p>
      <h2>Experience is built<br/><em>by getting involved.</em></h2>
      <p>These milestones reflect the different ways I have tried to contribute, learn and take responsibility — through student leadership, research, community service and leadership development.</p>
    </section>
    <section className="content-panel achievements-grid">
      {items.map((item,i)=><article className="achievement-card" key={item.title}>
        <div className="achievement-top"><span>{item.year}</span><Award size={20}/></div>
        <p className="eyebrow">{item.category}</p>
        <h3>{item.title}</h3><p>{item.text}</p><p className="achievement-detail">{item.detail}</p>
      </article>)}
    </section>
    <section className="journey-note"><div><p className="eyebrow">STILL IN PROGRESS</p><h2>Not a finished story.<br/><em>Just the beginning.</em></h2></div><p>I see each experience as a chance to learn, improve and take on greater responsibility. I intend to keep building on these foundations.</p></section>
  </main>;
}

function Projects() {
  return <main className="inner-page">
    <PageIntro number="03" label="PROJECTS & EXPERIENCE" photo="photo-award" title={<>Projects and<br/><em>research.</em></>} sub="Some websites I have worked on and a research programme I took part in."/>
    <section className="content-panel"><div className="project-list">{projects.map(p=><article className="project project-card" key={p.title}>
      <span className="project-no">{p.number}</span>
      <div><small>{p.type}</small><h3>{p.title}</h3><p>{p.text}</p><p className="project-contribution"><strong>Contribution:</strong> {p.contribution}</p>{p.url ? <a className="project-link" href={p.url} target="_blank" rel="noreferrer">{p.linkLabel} <ArrowUpRight size={15}/></a> : <span className="project-status">Collaborative research experience</span>}</div>
    </article>)}</div>
      <div className="case-studies">
        <p className="eyebrow">A CLOSER LOOK</p><h2>What went into<br/><em>these projects.</em></h2>
        <article><h3>Ministry Digital Platform</h3><p><strong>Purpose:</strong> Bring ministry information, announcements and activities together online.</p><p><strong>My contribution:</strong> Website design, content structure and front-end development for the ministry platform within Youth Parliament Ghana.</p><a href="https://mocypg.vercel.app/" target="_blank" rel="noreferrer">View website <ArrowUpRight size={15}/></a></article>
        <article><h3>JulietWrites</h3><p><strong>Purpose:</strong> Give a faith-based poetry project a dedicated place where readers can explore and share poems.</p><p><strong>My contribution:</strong> Website design, page structure and front-end development.</p><a href="https://julietwrites.vercel.app/" target="_blank" rel="noreferrer">View website <ArrowUpRight size={15}/></a></article>
        <article><h3>Sankofa STEM Fellowship</h3><p><strong>Focus:</strong> Research into bacteria found in the midgut of mosquitoes.</p><p><strong>My contribution:</strong> Participated as a member of Team Alpha.</p></article>
      </div>
    </section>
  </main>;
}

function Journey() {
  return <main className="inner-page"><PageIntro number="04" label="THE JOURNEY" photo="photo-ideal-africa" title={<>Education and<br/><em>experience.</em></>} sub="A few of the programmes and roles I have been part of."/>
    <section className="content-panel"><div className="timeline">{timeline.map(([year,title,desc])=><article key={title}><span>{year}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></section>
    <section className="journey-note"><div><p className="eyebrow">WHAT'S NEXT</p><h2>More to learn.<br/><em>More to do.</em></h2></div><p>I plan to keep studying, improving my skills and taking part in projects that challenge me.</p></section>
  </main>;
}


function Leadership() {
  return <main className="inner-page">
    <PageIntro number="06" label="LEADERSHIP & GOVERNANCE" title={<>Leadership through<br/><em>service and responsibility.</em></>} sub="A record of the roles and experiences that have shaped my interest in public affairs, administration and service."/>
    <section className="content-panel leadership-lead"><p className="eyebrow">MY APPROACH</p><h2>Leadership is<br/><em>responsibility in action.</em></h2><p>I see leadership as listening, working with others and taking responsibility for the tasks entrusted to me. My experiences in student leadership and Youth Parliament Ghana have strengthened my interest in how organisations serve people and how public institutions work.</p></section>
    <section className="content-panel leadership-grid">
      <article><span>2025–2026 · EJISUMAN SHS</span><h3>SRC President</h3><p>Served as SRC President, representing a student community of around 3,500 and working with students and school stakeholders on concerns raised by the student body.</p></article>
      <article><span>2026 · YOUTH PARLIAMENT GHANA</span><h3>Director, General Administration</h3><p>Serving within the Ministry of Communications, Digital Technology and Innovations in Youth Parliament Ghana, with a focus on general administration and supporting the ministry’s work.</p></article>
      <article><span>2026 · YOUTH ARISE</span><h3>Leadership Dairy Training Program</h3><p>Participated in a leadership development programme focused on strengthening understanding of leadership, responsibility and working with others.</p></article>
    </section>
    <section className="content-panel soft"><p className="eyebrow">AREAS I'M LEARNING ABOUT</p><h2>Governance, institutions<br/><em>and public service.</em></h2><p>I'm interested in public administration, accountability, youth participation and the role technology can play in making institutions more accessible and effective.</p></section>
  </main>;
}

function Journal() {
  const posts = [
    {date:'A NOTE ON LEADERSHIP',title:'Leadership begins with responsibility',text:'A title may create an opportunity to lead, but it is the work behind it that gives the role meaning. Listening carefully, communicating clearly and following through are habits I want to keep developing.'},
    {date:'TECHNOLOGY & SOCIETY',title:'Building technology with people in mind',text:'A useful digital project should do more than look good. It should make information easier to find, reduce friction and help people complete something that matters to them.'},
    {date:'AFRICA & DEVELOPMENT · AGENDA 2063',title:'The Africa We Want: all seven aspirations',text:'Agenda 2063 is the African Union’s shared blueprint for an integrated, prosperous and peaceful Africa, driven by its own citizens. Its seven aspirations set out a continent-wide vision for the future. Aspiration 1: A prosperous Africa based on inclusive growth and sustainable development. Aspiration 2: An integrated continent, politically united and based on the ideals of Pan-Africanism and the vision of Africa’s Renaissance. Aspiration 3: An Africa of good governance, democracy, respect for human rights, justice and the rule of law. Aspiration 4: A peaceful and secure Africa. Aspiration 5: An Africa with a strong cultural identity, common heritage, shared values and ethics. Aspiration 6: An Africa whose development is people-driven, relying on the potential of African people, especially its women and youth, and caring for children. Aspiration 7: Africa as a strong, united, resilient and influential global player and partner. These aspirations are interconnected: together they express the Africa we want to build by 2063.'}
  ];
  return <main className="inner-page">
    <PageIntro number="07" label="NOTES & REFLECTIONS" title={<>Ideas I'm<br/><em>thinking about.</em></>} sub="Short reflections on leadership, technology, education and African development."/>
    <section className="content-panel journal-grid">{posts.map((p,i)=><article key={p.title} className={i===2?'agenda-journal-card':''}><span>{p.date} · NOTE 0{i+1}</span><h2>{p.title}</h2><p>{p.text}</p>{i===2?<><div className="agenda-aspirations">
      <article><b>01</b><h3>A prosperous Africa</h3><p>Inclusive growth and sustainable development.</p></article>
      <article><b>02</b><h3>An integrated continent</h3><p>Political unity, Pan-Africanism and the African Renaissance.</p></article>
      <article><b>03</b><h3>Good governance</h3><p>Democracy, human rights, justice and the rule of law.</p></article>
      <article><b>04</b><h3>Peace and security</h3><p>A peaceful and secure Africa.</p></article>
      <article><b>05</b><h3>Cultural identity</h3><p>Common heritage, shared values and ethics.</p></article>
      <article><b>06</b><h3>People-driven development</h3><p>Unlocking the potential of African people, especially women and youth, while caring for children.</p></article>
      <article><b>07</b><h3>A global partner</h3><p>A strong, united, resilient and influential Africa in the world.</p></article>
    </div><a className="agenda-source" href="https://www.au.int/en/agenda2063/aspirations" target="_blank" rel="noreferrer">Explore the African Union’s official Agenda 2063 aspirations ↗</a></>:<small>Personal reflection</small>}</article>)}</section>
    <section className="content-panel soft"><p className="eyebrow">AN ONGOING JOURNAL</p><h2>More questions.<br/><em>Better thinking.</em></h2><p>This space will grow as I learn, take part in projects and develop ideas worth sharing.</p></section>
  </main>;
}

function Media() {
  const items = [
    {src:'https://raw.githubusercontent.com/qwametwumasiagyemangduah-jpg/gospeltwumasi/main/IMG-20260825-WA0106.jpg',title:'Ideal Africa Challenge · 2026',desc:'A photograph associated with my participation in the challenge.'},
    {src:'/IMG-20260821-WA0001.jpg',title:'Project and programme moments',desc:'A photograph from my collection of project-related experiences.'},
    {src:'https://raw.githubusercontent.com/qwametwumasiagyemangduah-jpg/gospeltwumasi/main/IMG-20260821-WA0006.jpg',title:'Research and collaboration',desc:'A photograph from my collection of learning and collaboration.'}
  ];
  return <main className="inner-page">
    <PageIntro number="08" label="MEDIA & RECOGNITION" title={<>A visual record<br/><em>of the journey.</em></>} sub="Selected photographs and milestones from programmes, projects and learning experiences."/>
    <section className="content-panel media-grid">{items.map(item=><article key={item.src}><img src={item.src} alt={item.title}/><div><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}</section>
    <section className="content-panel media-note"><p className="eyebrow">DOCUMENTATION</p><h2>Certificates and<br/><em>formal recognition.</em></h2><p>This section can also hold verified certificates, official programme records, event features and published mentions as they become available. Only confirmed documents and recognitions will be displayed.</p></section>
  </main>;
}

function Experience() {
  const skills = [['HTML & CSS','Page structure, layouts and visual presentation.'],['JavaScript','Website behaviour and interactivity.'],['React','Building pages and reusable components.'],['GitHub & Vercel','Managing code and deploying websites.'],['Website design','Planning content and responsive layouts.'],['Research and teamwork','Collaborative research through the Sankofa STEM Fellowship.']];
  const achievements = [
    ['2025–2026','SRC President · Ejisuman SHS','Represented students and helped address concerns and organise school activities.'],
    ['2026','Sankofa STEM Fellowship','Joined Team Alpha to take part in research into bacteria found in the midgut of mosquitoes.'],
    ['2026','Ideal Africa Challenge','Reached the final stage of a challenge inspired by the African Union’s Agenda 2063.'],
    ['2026','Director, General Administration · Youth Parliament Ghana','Serving within the Ministry of Communications, Digital Technology and Innovations.'],
    ['2026','Leadership Dairy Training Program','Participated in the programme organised by Youth Arise.']
  ];
  const photos = [
    ['https://raw.githubusercontent.com/qwametwumasiagyemangduah-jpg/gospeltwumasi/main/IMG-20260825-WA0106.jpg','Ideal Africa Challenge · 2026','A photograph from my participation in the Ideal Africa Challenge, inspired by the African Union’s Agenda 2063.'],
    ['https://raw.githubusercontent.com/qwametwumasiagyemangduah-jpg/gospeltwumasi/main/IMG-20260821-WA0006.jpg','Sankofa STEM Fellowship · Research','A photograph from my research and collaboration experience with Team Alpha.']
  ];
  return <main className="inner-page">
    <PageIntro number="02" label="EDUCATION, LEADERSHIP & EXPERIENCE" title={<>What I've learned<br/><em>by getting involved.</em></>} sub="My studies, practical skills, leadership roles, programmes and experiences in one place."/>
    <section className="content-panel"><p className="eyebrow">EDUCATION</p><div className="education-list">
      <article><span className="education-date">2026 – April 2027</span><div><h2>Online Diploma in Computer Science</h2><h3>Nexford University</h3><p>Currently studying online for a Diploma in Computer Science, with the programme expected to run until April 2027.</p></div></article>
      <article><span className="education-date">PREVIOUS</span><div><h2>General Science</h2><h3>Ejisuman Senior High School</h3><p>Completed my secondary education in the General Science programme.</p></div></article>
    </div></section>
    <section className="content-panel"><p className="eyebrow">PRACTICAL SKILLS</p><div className="skills-grid">{skills.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><h2>{title}</h2><p>{desc}</p></article>)}</div><p className="skills-note">These are areas I have worked with while building websites and learning Computer Science. I am continuing to develop my knowledge and experience.</p></section>
    <section className="content-panel"><p className="eyebrow">LEADERSHIP & MILESTONES</p><div className="timeline">{achievements.map(([year,title,desc])=><article key={title}><span>{year}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></section>
    <section className="content-panel soft"><p className="eyebrow">LEADERSHIP & GOVERNANCE</p><h2>Responsibility in<br/><em>service of others.</em></h2><p>I see leadership as listening, working with others and taking responsibility. My experiences have strengthened my interest in public administration, accountability, youth participation and how institutions serve people.</p></section>
    <section className="content-panel"><p className="eyebrow">PHOTOGRAPHS & EXPERIENCES</p><div className="media-grid">{photos.map(([src,title,desc])=><article key={src}><img src={src} alt={title}/><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></section>
    <section className="journey-note"><div><p className="eyebrow">STILL IN PROGRESS</p><h2>More to learn.<br/><em>More to do.</em></h2></div><p>I plan to keep studying, improving my skills and taking part in projects that challenge me.</p></section>
  </main>;
}

function Interests() {
  return <main className="inner-page">
    <PageIntro number="03" label="INTERESTS & IDEAS" title={<>What I'm curious<br/><em>about.</em></>} sub="The subjects I care about, the questions I explore and the ideas shaping my aspirations."/>
    <section className="content-panel"><div className="focus-grid">
      <article><Users/><h3>Leadership & governance</h3><p>Student leadership, public administration, accountable institutions and community engagement.</p></article>
      <article><Code2/><h3>Technology</h3><p>Building useful digital experiences and exploring how technology can solve real problems.</p></article>
      <article><FlaskConical/><h3>Science & research</h3><p>Scientific inquiry, research and learning how to assess evidence.</p></article>
      <article><BookOpen/><h3>Education & public service</h3><p>Expanding access to knowledge and understanding how public decisions affect people.</p></article>
      <article><Globe2/><h3>African development</h3><p>Pan-African cooperation, sustainable development and the future envisioned in Agenda 2063.</p></article>
      <article><HeartHandshake/><h3>Human wellbeing</h3><p>An interest in human nutrition, health education and improving quality of life.</p></article>
    </div></section>
    <section className="content-panel journal-grid">
      <article><span>A NOTE ON LEADERSHIP</span><h2>Leadership begins with responsibility</h2><p>A title may create an opportunity to lead, but it is the work behind it that gives the role meaning. Listening carefully, communicating clearly and following through are habits I want to keep developing.</p></article>
      <article><span>TECHNOLOGY & SOCIETY</span><h2>Building technology with people in mind</h2><p>A useful digital project should do more than look good. It should make information easier to find, reduce friction and help people complete something that matters to them.</p></article>
      <article className="agenda-journal-card"><span>AFRICA & DEVELOPMENT · AGENDA 2063</span><h2>The Africa We Want: all seven aspirations</h2><p>Agenda 2063 is the African Union’s shared blueprint for an integrated, prosperous and peaceful Africa, driven by its own citizens. Its seven aspirations set out a continent-wide vision for the future.</p><div className="agenda-aspirations">
        <article><b>01</b><h3>A prosperous Africa</h3><p>Inclusive growth and sustainable development.</p></article>
        <article><b>02</b><h3>An integrated continent</h3><p>Political unity, Pan-Africanism and the African Renaissance.</p></article>
        <article><b>03</b><h3>Good governance</h3><p>Democracy, human rights, justice and the rule of law.</p></article>
        <article><b>04</b><h3>Peace and security</h3><p>A peaceful and secure Africa.</p></article>
        <article><b>05</b><h3>Cultural identity</h3><p>Common heritage, shared values and ethics.</p></article>
        <article><b>06</b><h3>People-driven development</h3><p>Unlocking the potential of African people, especially women and youth, while caring for children.</p></article>
        <article><b>07</b><h3>A global partner</h3><p>A strong, united, resilient and influential Africa in the world.</p></article>
      </div><a className="agenda-source" href="https://www.au.int/en/agenda2063/aspirations" target="_blank" rel="noreferrer">Explore the African Union’s official Agenda 2063 aspirations ↗</a></article>
    </section>
  </main>;
}

function Contact() {
  const emails = [
    {label:'Primary email',address:'gospelagyemangduah@gmail.com'},
    {label:'Alternative email',address:'qwametwumasiagyemangduah@gmail.com'}
  ];
  return <main className="inner-page contact-page">
    <PageIntro number="05" label="CONTACT" title={<>Let's start<br/><em>a conversation.</em></>} sub="For opportunities, project enquiries, professional connections or simply to exchange ideas."/>
    <section className="content-panel contact-welcome">
      <div><p className="eyebrow">GET IN TOUCH</p><h2>Good things can<br/><em>start with a conversation.</em></h2></div>
      <p>I'm open to connecting with people and organisations working across technology, research, education, leadership and public service. If something here resonates with you, feel free to reach out.</p>
    </section>
    <section className="contact-methods">
      <div className="contact-email-panel">
        <p className="eyebrow">EMAIL</p><h2>Write to me.</h2>
        <p className="contact-support">Choose the email address that works best for your enquiry.</p>
        <div className="email-list">{emails.map(e=><a key={e.address} href={`mailto:${e.address}`} className="email-item"><span><small>{e.label}</small><strong>{e.address}</strong></span><ArrowUpRight/></a>)}</div>
      </div>
      <div className="contact-social-panel">
        <p className="eyebrow">ELSEWHERE ONLINE</p><h2>Find me online.</h2>
        <div className="contact-links">{socialLinks.map(({label,url,Icon})=><a key={label} href={url} target="_blank" rel="noreferrer"><Icon/><span><strong>{label}</strong><small>{label === 'Instagram' ? '@qwame_twumasi08' : label === 'GitHub' ? 'Projects and code' : 'Professional profile'}</small></span><ArrowUpRight/></a>)}</div>
      </div>
    </section>
    <section className="contact-bottom"><p className="eyebrow">AREAS OF INTEREST</p><p>Technology <span>·</span> Research <span>·</span> Education <span>·</span> Leadership <span>·</span> Public service</p></section>
  </main>;
}

function App() {
  const pages = {"/":Home,"/about":About,"/experience":Experience,"/interests":Interests,"/projects":Projects,"/contact":Contact,"/education":Experience,"/skills":Experience,"/achievements":Experience,"/leadership":Experience,"/journal":Interests,"/media":Experience,"/focus":Interests,"/journey":Experience};
  const Page = pages[path];
  React.useEffect(() => {
    const titles = {'/':'Gospel Twumasi Agyemang Duah | Personal Website','/about':'About | Gospel Twumasi Agyemang Duah','/experience':'Experience | Gospel Twumasi Agyemang Duah','/interests':'Interests & Ideas | Gospel Twumasi Agyemang Duah','/projects':'Projects | Gospel Twumasi Agyemang Duah','/contact':'Contact | Gospel Twumasi Agyemang Duah'};
    document.title = titles[path] || 'Page Not Found | Gospel Twumasi Agyemang Duah';
    const descriptions = {'/':'Personal website of Gospel Twumasi Agyemang Duah, a Ghanaian Computer Science student.','/about':'Learn about Gospel Twumasi Agyemang Duah and his background.','/experience':'Education, skills, leadership, achievements and experiences of Gospel Twumasi Agyemang Duah.','/interests':'Interests and reflections on leadership, technology, science, public service and African development.','/projects':'Explore digital projects and research experiences by Gospel Twumasi Agyemang Duah.','/contact':'Connect with Gospel Twumasi Agyemang Duah through his social profiles and email.'};
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', descriptions[path] || 'Personal website of Gospel Twumasi Agyemang Duah.');
  }, []);
  return <><Header/>{Page ? <Page/> : <main className="inner-page"><PageIntro number="404" label="PAGE NOT FOUND" title={<>This page isn't <em>here.</em></>} sub="The page may have moved or the address may be incorrect."/><a className="button primary" href="/">Return home <ArrowUpRight size={16}/></a></main>}<Footer/></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
