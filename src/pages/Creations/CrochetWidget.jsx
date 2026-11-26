
import { useState } from 'react'
import crochet from './data/crochetProjects.json'
import './CrochetWidget.css'

export function CrochetWidget() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? crochet.length - 1 : prevIndex - 1
    )
  }

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === crochet.length - 1 ? 0 : prevIndex + 1
    )
  }

  return (
    <div className='crochet-widget'>

      <button className='arrow' onClick={prevImage}>
        &#10094;
      </button>

      <div className='crochet-content'>
        <div
          className='crochet-track'
          style={{
            transform: `translateX(-${currentIndex * 100}%)`
          }}
        >
          {crochet.map((image) => (
            <div className='crochet-slide' key={image.name}>
              <img
                src={image.src}
                alt={image.name}
                className='crochet-image'
              />
            </div>
          ))}
        </div>
      </div>

      <button className='arrow' onClick={nextImage}>
        &#10095;
      </button>

    </div>
  )
}
