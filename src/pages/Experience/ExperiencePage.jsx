import './ExperiencePage.css'
import experienceData from './data/experience.json'

export function ExperiencePage() {
  return (
    <div className='experience-page light-pink-background'>
      <div className='experience-content'>
        {experienceData.map((section) => (
          <div className='experience-section'>
            <h1 className='experience-title'>{section.title}</h1>
            {section.body.map((paragraph) => (
              <p className='experience-paragraph'>{paragraph}</p>
            ))}
            <img src={section.image} className='experience-image' />
          </div>
        ))}
      </div>
    </div>
  )
}