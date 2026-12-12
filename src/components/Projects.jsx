import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Projects we have built</h2>
          <p className="section-intro">
            Each project is labelled so you can see what it is: client work, a group project, or a personal
            or demo build.
          </p>
        </div>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.title} className="project">
              <div className="project-main">
                <h3>{project.title}</h3>
                <span className="tag">{project.type}</span>
              </div>
              <div className="project-body">
                <p>{project.description}</p>
                <p className="tech">{project.tech.join(' · ')}</p>
              </div>
              <div className="project-links">
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  Live site <FaArrowUpRightFromSquare aria-hidden="true" />
                  <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                </a>
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    Source <FaArrowUpRightFromSquare aria-hidden="true" />
                    <span className="sr-only"> code for {project.title} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
