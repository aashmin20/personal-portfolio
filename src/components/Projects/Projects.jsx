import { useState } from 'react'
import { projects } from '../../data/portfolioData'
import SectionHeading from '../SectionHeading/SectionHeading'
import BudgetTrackerDemo from './BudgetTrackerDemo'
import ChatbotDemo from './ChatbotDemo'
import './Projects.css'

const DEMO_COMPONENTS = {
  budget: BudgetTrackerDemo,
  chatbot: ChatbotDemo,
}

export default function Projects() {
  const [openDemoId, setOpenDemoId] = useState(null)

  return (
    <section id="projects" className="section projects">
      <SectionHeading command="git log --oneline --stat" title="Projects" />

      <ol className="projects__log">
        {projects.map((project) => {
          const DemoComponent = project.demoType ? DEMO_COMPONENTS[project.demoType] : null
          const isOpen = openDemoId === project.id

          return (
            <li className="projects__commit card" key={project.id}>
              <div className="projects__commit-line">
                <span className="projects__hash mono">{project.id}</span>
                <h3 className="projects__name">{project.name}</h3>
              </div>

              <p className="projects__description">{project.description}</p>

              <ul className="projects__tech">
                {project.tech.map((tech) => (
                  <li className="tag" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="projects__links">
                <a className="btn" href={project.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                {project.demo ? (
                  <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo ↗
                  </a>
                ) : DemoComponent ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setOpenDemoId(isOpen ? null : project.id)}
                  >
                    {isOpen ? 'Hide Demo' : 'Try Live Demo'}
                  </button>
                ) : (
                  <span className="projects__no-demo mono">demo pending</span>
                )}
              </div>

              {DemoComponent && isOpen && <DemoComponent />}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
