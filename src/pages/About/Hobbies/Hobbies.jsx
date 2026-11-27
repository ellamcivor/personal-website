import { useState } from 'react'
import './Hobbies.css'
import hobbiesData from './data/hobbies.json'
// import Stars from './images/stars.png'

export function Hobbies() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? hobbiesData.length - 1 : prevIndex - 1
    )
  }

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === hobbiesData.length - 1 ? 0 : prevIndex + 1
    )
  }

  return (
    <section className='screen hobbies-container green-background'>

      <div className='hobbies-content'>
        <div className='hobbies-row-1'>
          <h2 className='hobbies-title'>hobbies</h2>
        </div>

        <div className='hobbies-row-2'>
          <button className='arrow' onClick={prevImage}>
            &#10094;
          </button>

          <div className='hobbies-image-content'>
            <div
              className='hobbies-track'
              style={{
                transform: `translateX(-${currentIndex * 100}%)`
              }}
            >
              {hobbiesData.map((hobby) => (
                <div className='hobbies-slide' key={hobby.name}>
                  <img
                    src={hobby.imageURL}
                    alt={hobby.name}
                    className='hobbies-image'
                  />
                  <h3 className='hobby-title'>{hobby.name}</h3>
                </div>
              ))}
            </div>
          </div>

          <button className='arrow' onClick={nextImage}>
            &#10095;
          </button>
        </div>
      </div>

      {/* <img src={Stars} className='hobbies-stars' /> */}

    </section>
  )
}