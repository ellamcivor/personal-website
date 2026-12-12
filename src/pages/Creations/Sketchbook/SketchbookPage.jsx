import { useEffect } from 'react'
import './SketchbookPage.css'
import sketchbookData from '../data/sketchbookData.json'

export function SketchbookPage() {
  useEffect(() => {
    document.title = "Sketchbook - Ella McIvor"
  }, [])

  return (
    <div className='sketchbook-page green-background'>

      <div className='sketchbook-content'>
        <h2>sketchbook</h2>

        <div className='sketchbook-grid'>

          {sketchbookData.map((item) => (
            <div className='sketchbook-item-container'>
              <img src={item.src} className='sketchbook-item-image' />
              <p className='sketchbook-item-label'>{item.name}</p>
              <p className='sketchbook-item-year'>{item.year}</p>
            </div>
          ))}

        </div>
      </div>

    </div>
  )
}