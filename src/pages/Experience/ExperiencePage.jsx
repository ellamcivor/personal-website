import './ExperiencePage.css'
import experienceData from './data/experience.json'

export function ExperiencePage() {
  return (
    <div className='experience-page light-pink-background'>
      <div className='experience-content'>

        {experienceData.map((section) => (
          <div className={`experience-section ${section.background}`}>
            <h1 className={`experience-title  ${section.titleColor}`}>{section.title}</h1>
            <img src={section.image} className={`experience-image`} />
            {section.body.map((paragraph) => (
              <p className={`experience-paragraph ${section.paragraphColor}`}>{paragraph}</p>
            ))}
          </div>
        ))}

      </div>
    </div>
  )
}