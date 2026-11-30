import './SketchbookPage.css'
import sketchbookData from '../data/sketchbookData.json'

export function SketchbookPage() {
  return (
    <div className='sketchbook-page dark-pink-background'>

      <div className='sketchbook-content'>
        <h2 className='sketchbook-title'>sketchbook</h2>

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