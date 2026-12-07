import './ContactPage.css'
import Me from './images/me.png'
import CVIcon from './images/cv.PNG'
import LinkedInIcon from './images/linkedin.PNG'
import GitHubIcon from './images/github.PNG'
import EmailIcon from './images/email.PNG'

export function ContactPage() {
  return (
    <div className='contact-page light-pink-background'>

      <h2 className='contact-header'>find me elsewhere!</h2>

      <a href="/data/Ella_McIvor_Resume_2026.pdf" target="_blank" rel="noreferrer" className='contact-link'>
        <img src={CVIcon} className='contact-icon' />
        CV
      </a>

      <a href="https://github.com/ellamcivor" target="_blank" rel="noreferrer" className='contact-link'>
        <img src={GitHubIcon} className='contact-icon' />
        ellamcivor
      </a>

      <a href="https://www.linkedin.com/in/ella-mcivor-588272265/" target="_blank" rel="noreferrer" className='contact-link'>
        <img src={LinkedInIcon} className='contact-icon' />
        ella mcivor
      </a>

      {/* make copiable on click */}
      <div className='contact-link pointer'>
        <img src={EmailIcon} className='contact-icon' />
        <p className='contact-email'>emcivorr@gmail.com</p>
      </div>

      <img src={Me} className='contact-image' />

    </div>
  )
}