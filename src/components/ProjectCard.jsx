import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <a className={`project-art ${project.visual}`} href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
        <div className="art-window">
          <div className="window-top"><span /><span /><span /><b>{project.title}</b></div>
          {project.visual === 'payment' && <div className="payment-ui"><small>PAYMENT OVERVIEW</small><strong>₹ 24,850.00</strong><div className="payment-line"><span>Risk assessment</span><b>LOW RISK</b></div><div className="fake-bars"><i/><i/><i/><i/><i/></div></div>}
          {project.visual === 'radar' && <div className="radar-ui"><div className="radar-ring"><span/><b>JOB<br/>RADAR</b></div><div className="radar-chip one">Java Developer</div><div className="radar-chip two">Frontend Intern</div></div>}
          {project.visual === 'resume' && <div className="resume-ui"><div className="resume-sheet"><b>RESUME</b><i/><i/><i/><i/><span>SKILLS</span><i/><i/></div><div className="score-card"><small>MATCH SCORE</small><strong>86<span>%</span></strong><i/></div></div>}
        </div>
        <span className="project-open"><ArrowUpRight size={18}/></span>
      </a>
      <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </motion.article>
  )
}
