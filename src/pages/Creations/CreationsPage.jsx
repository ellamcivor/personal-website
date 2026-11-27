import './CreationsPage.css'
import Crochet from '/images/crochet/dumpling-stuffy.png'
import Sketchbook from '/images/sketchbook/watercolor1.png'
import Scrapbook from '/images/scrapbook/California2025/California2025-01.png'

export function CreationsPage() {
  return (
    <div className='page creations-page'>

      <div className='creation-type' id='crochet' >
        <div className='creation-image-container'>
          <img src={Crochet} className='creation-type-image' />
        </div>
        <p className='creation-label'>crochet</p>
      </div>

      <div className='creation-type' id='sketchbook' >
        <div className='creation-image-container'>
          <img src={Sketchbook} className='creation-type-image' />
        </div>
        <p className='creation-label'>sketchbook</p>
      </div>

      <div className='creation-type' id='scrapbook' >
        <div className='creation-image-container'>
          <img src={Scrapbook} className='creation-type-image' />
        </div>
        <p className='creation-label'>scrapbooks</p>
      </div>

    </div>
  )
}