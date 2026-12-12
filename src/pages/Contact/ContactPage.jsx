import { useState, useEffect } from 'react'
import './ContactPage.css'
import Me from './images/me.png'
import CVIcon from './images/cv.PNG'
import LinkedInIcon from './images/linkedin.PNG'
import GitHubIcon from './images/github.PNG'
import EmailIcon from './images/email.PNG'
import PushPin from './images/push-pin.png'

export function ContactPage() {
  useEffect(() => {
    document.title = "Contact - Ella McIvor"
  }, [])

  const email = 'emcivorr@gmail.com'
  const [copied, setCopied] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleCopy = async (e) => {
    try {
      await navigator.clipboard.writeText(email)
      setMousePosition({ x: e.clientX, y: e.clientY })
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='contact-page green-background'>
      <div className='contact-content light-pink-background'>

        <h2 className='contact-header'>find me elsewhere!</h2>

        <a href='/data/Ella_McIvor_Resume_2026.pdf' target='_blank' rel='noreferrer' className='contact-link'>
          <img src={CVIcon} className='contact-icon' />
          CV
        </a>

        <a href='https://github.com/ellamcivor' target='_blank' rel='noreferrer' className='contact-link'>
          <img src={GitHubIcon} className='contact-icon' />
          ellamcivor
        </a>

        <a href='https://www.linkedin.com/in/ella-mcivor-588272265/' target='_blank' rel='noreferrer' className='contact-link'>
          <img src={LinkedInIcon} className='contact-icon' />
          ella mcivor
        </a>

        {/* make copiable on click */}
        <div
          className='contact-link pointer'
          onClick={handleCopy}
          onMouseMove={(e) =>
            setMousePosition({ x: e.clientX, y: e.clientY })
          }
        >
          <img src={EmailIcon} className='contact-icon' />
          <p className='contact-email'>emcivorr@gmail.com</p>
        </div>

        {copied && (
          <div
            className='copy-tooltip'
            style={{
              left: mousePosition.x + 15,
              top: mousePosition.y + 15
            }}
          >
            Copied!
          </div>
        )}

        <img src={Me} className='contact-image' />
        <img src={PushPin} className='contact-push-pin' />

      </div>
    </div>
  )
}