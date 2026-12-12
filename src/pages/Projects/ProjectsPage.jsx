import { useState, useRef, useEffect } from 'react'
import './ProjectsPage.css'
import Folder from './images/folder.png'
import projects from './data/projects.json'

export function ProjectsPage() {
  useEffect(() => {
    document.title = "Projects - Ella McIvor"
  }, [])

  const projectWindowRef = useRef(null)

  const [selectedFolder, setSelectedFolder] = useState('1')

  const handleProjectClick = (project) => {
    setSelectedFolder(project)
  }

  const [selectedTab, setSelectedTab] = useState('about')

  const handleTabClick = (tab) => {
    setSelectedTab(tab)
  }

  const selectedProject = projects.find(
    (project) => project.id === selectedFolder
  );

  useEffect(() => {
    if (projectWindowRef.current) {
      projectWindowRef.current.scrollTop = 0
    }
  }, [selectedFolder], [selectedTab])

  return (
    <div className='projects-page light-pink-background'>

      <div className='folders-container green-background'>
        <div className='folders-grid'>
          {projects.map((project) => (
            <div
              className='folder'
              key={project.id}
              onClick={() => {
                handleProjectClick(project.id)
                handleTabClick('about')
              }}
            >
              <img src={Folder} alt='Folder' />
              <h3 className={`${project.id === selectedFolder ? 'selected-project' : 'unselected-project'}`}>{project.name}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className='projects-content'>
        <div>
          <div className='project-menu'>

            <button
              onClick={() => handleTabClick('about')}
              className={selectedTab === 'about' ? 'selected-tab' : 'unselected-tab'}
            >
              About
            </button>

            <button
              onClick={() => handleTabClick('tech')}
              className={selectedTab === 'tech' ? 'selected-tab' : 'unselected-tab'}
            >
              Tech
            </button>

            <button className='unselected-tab'>
              {selectedProject && (
                <a
                  className='code-link'
                  href={selectedProject.link}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Link
                </a>
              )}
            </button>

          </div>

          <div className='project-window' ref={projectWindowRef}>
            {selectedFolder && (
              <>

                {selectedTab === 'about' && (
                  <>
                    {selectedProject.description.map((paragraph) => (
                      <p className='description-paragraph'>{paragraph}</p>
                    ))}
                  </>
                )}

                {selectedTab === 'tech' && (
                  <>
                    {selectedProject.technologies.map((tech) => (
                      <div key={tech.name}>
                        <h4>{tech.name}</h4>
                        <p className='tech-use'>{tech.use}</p>
                      </div>
                    ))}
                  </>
                )}

              </>
            )}

          </div>
        </div>
      </div>
    </div >
  )
}