import { useEffect } from 'react'
import './ExperiencePage.css'
import experienceData from './data/experience.json'

export function ExperiencePage() {
  useEffect(() => {
    document.title = "Experience - Ella McIvor"
  }, [])

  return (
    <div className='experience-page light-pink-background'>
      <div className='experience-content'>

        {experienceData.map((section) => (
          <div className={`experience-section ${section.background}`}>
            <h1 className={`experience-title  ${section.titleColor}`}>{section.title}</h1>
            {section.image &&
              <img src={section.image} className={`experience-image ${section.imageSize}`} />
            }
            {section.body.map((paragraph) => (
              <p className={`experience-paragraph ${section.paragraphColor}`}>{paragraph}</p>
            ))}
            {section.link &&
              <a href={section.link} target='_blank' rel='noreferrer' className={`experience-link ${section.linkColor}`}>
                {section.linkText}
              </a>
            }
          </div>
        ))}

      </div>
    </div>
  )
}