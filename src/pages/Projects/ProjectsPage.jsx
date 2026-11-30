import { useState } from 'react'
import './ProjectsPage.css'
import projectsData from './data/projects.json'

export function ProjectsPage() {
  const [expandedProject, setExpandedProject] = useState(null)

  const toggleProject = (projectName) => {
    setExpandedProject((prev) =>
      prev === projectName ? null : projectName
    )
  }

  return (
    <div className='projects-page'>

      {projectsData.map((project) => (
        <div className='project-container' key={project.name}>

          <h2
            className='project-title'
            onClick={() => toggleProject(project.name)}
          >
            {project.name}
            <span>
              {expandedProject === project.name ? '−' : '+'}
            </span>
          </h2>

          <div className={`project-dropdown ${expandedProject === project.name ? 'expanded' : ''}`}>
            <div className='project-dropdown-inner'>
              <div className='project-content'>
                <h3 className='project-h3'>About</h3>
                <p className='project-description'>
                  {project.description}
                  <br /><br />
                  {project.personalThoughts && project.personalThoughts}
                </p>

                <h3 className='project-h3'>Tech</h3>
                <div className='tech-list project-description'>
                  {project.technologies.map((tech) => (
                    <div key={tech.name}>
                      <span className='tech-list-item-header'>{tech.name}</span>
                      <br />
                      {tech.use}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      ))}

    </div>
  )
}