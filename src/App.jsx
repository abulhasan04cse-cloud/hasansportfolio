 import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Terminal, Braces, Database, ExternalLink,Download } from 'lucide-react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import ProjectCard from './components/ProjectCard'
import ContactForm from './components/ContactForm'
import { profile, projects, experience, toolGroups, notes } from './data'
import profileImage from './assets/ah.jpeg'
const icons = [Code2, Braces, Database, Terminal]

function App() {
  return (
    <div id="home">
      <Navbar />
      <main>
        <section className="hero container">
          <div className="hero-topline"><span>AVAILABLE FOR OPPORTUNITIES</span><span className="availability"><i/> OPEN TO WORK</span></div>
          <motion.div className="hero-main" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="hero-copy">
              <p className="hero-kicker"><strong>HELLO, I'M ABUL HASAN</strong></p>
              <h1>Building useful<br/><span>digital things.</span></h1>
              <p className="hero-description">{profile.intro}</p>
              
<div className="hero-actions">
  <a className="button-dark" href="#projects">
    EXPLORE MY WORK <ArrowUpRight size={16} />
  </a>

  <a
    className="button-dark"
    href="/Hasan_developer.pdf"
    download="Hasan_developer.pdf"
  >
    DOWNLOAD RESUME <Download size={16} />
  </a>

  <a className="text-link" href="#contact">
    GET IN TOUCH <ArrowDown size={14} />
  </a>
</div>

            </div>
            <div className="hero-aside">
              <div className="portrait-card">
                <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/>
                <img
  src={profileImage}
  alt="Abul Hasan"
  className="portrait-image"
/>
                <div className="portrait-caption"><span>DEVELOPER</span><b>JAVA · WEB · LINUX</b></div>
              </div>
              <div className="aside-note"><span className="note-star">✳</span><p>Curious by nature.<br/>Builder by practice.</p></div>
            </div>
          </motion.div>
          <div className="hero-bottom"><span><MapPin size={14}/> {profile.location}</span><span>JAVA BACKEND / FULL-STACK DEVELOPMENT</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="intro-strip">
          <div className="container intro-grid">
            <p className="eyebrow"><span>01</span><i/> A LITTLE ABOUT ME</p>
            <div><p className="intro-statement">I’m a computer science graduate focused on <em>backend engineering</em> and building thoughtful web experiences.</p><p className="intro-detail">My current toolkit includes Java, Spring Boot, SQL, React and the MERN stack. I like understanding how things work, learning by building, and improving one practical project at a time.</p></div>
          </div>
        </section>

        <section className="stats-section container">
          <div className="stat"><strong>2026</strong><span>GRADUATE</span></div>
          <div className="stat"><strong>Java</strong><span>PRIMARY BACKEND</span></div>
      
          <div className="stat"><strong>MERN</strong><span>FULL-STACK TOOLKIT</span></div>
          <div className="stat"><strong> ∞ </strong><span>THINGS TO LEARN</span></div>
        </section>

        <section id="projects" className="section container">
          <SectionHeading number="02" eyebrow="SELECTED WORK" title={<>Recent<br/><span>projects.</span></>}/>
          <div className="section-intro"><p>A selection of academic, personal and in-progress work. Each project is an opportunity to practise solving a real development problem.</p><a href={profile.github} target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={14}/></a></div>
          <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index}/>)}</div>
        </section>

        <section id="experience" className="experience-section">
          <div className="container experience-layout">
            <div className="experience-title"><SectionHeading number="03" eyebrow="THE JOURNEY" title={<>Learning<br/><span>by doing.</span></>}/><p>My path so far is shaped by formal study, hands-on projects and consistent self-learning.</p></div>
            <div className="timeline">{experience.map((item, i) => <motion.article className="timeline-item" key={item.title} initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1}}><div className="timeline-date">{item.date}</div><div className="timeline-content"><span className="timeline-type">{item.type}</span><h3>{item.title}</h3><h4>{item.company}</h4><p>{item.description}</p></div></motion.article>)}</div>
          </div>
        </section>

        <section id="tools" className="section container tools-section">
          <SectionHeading number="04" eyebrow="MY TOOLKIT" title={<>Tools of<br/><span>the trade.</span></>}/>
          <div className="tools-layout"><p className="tools-lead">Technologies I use, practise and continue to explore while building web applications.</p><div className="tool-groups">{toolGroups.map((group, i) => {const Icon = icons[i]; return <div className="tool-group" key={group.label}><div className="tool-group-title"><Icon size={17}/><span>{group.label}</span></div><div className="tool-pills">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>})}</div></div>
        </section>

        <section id="thoughts" className="thoughts-section">
          <div className="container"><SectionHeading number="05" eyebrow="NOTES & IDEAS" title={<>Still curious.<br/><span>Always learning.</span></>}/>
            <div className="notes-grid">{notes.map((note, i)=><article className="note-card" key={note.title}><div className="note-top"><span>{note.date}</span><span>0{i+1}</span></div><h3>{note.title}</h3><p>{note.description}</p><div className="note-bottom"><span>{note.read}</span><ArrowUpRight size={16}/></div></article>)}</div>
          </div>
        </section>

        <section id="contact" className="contact-section container">
          <div className="contact-heading"><SectionHeading number="06" eyebrow="GET IN TOUCH" title={<>Let's build<br/><span>something.</span></>}/><p>Have a role, project or idea in mind? Send me a message. I’m open to meaningful conversations and opportunities to grow.</p>
            <div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn <ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub <ArrowUpRight size={13}/></a></div>
          </div>
          <ContactForm/>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><a className="brand" href="#home"><span className="brand-mark">AH</span><span>ABUL HASAN<span className="brand-dot">.</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY.</span><a href="#home">BACK TO TOP ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ABUL HASAN. ALL RIGHTS RESERVED.</span><span>JAVA · REACT · BUILDING IN PUBLIC</span></div></footer>
    </div>
  )
}

export default App
