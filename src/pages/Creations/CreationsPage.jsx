import { Link } from 'react-router'
import './CreationsPage.css'
import Crochet from '/images/crochet/dumpling-stuffy.png'
import Sketchbook from '/images/sketchbook/watercolor1.png'
import Scrapbook from '/images/scrapbook/California2025/California2025-01.png'
// import TopStars from './images/top-stars.png'
// import BottomStars from './images/bottom-stars.png'

export function CreationsPage() {
  return (
    <div className='page creations-page green-background'>

      {/* <img src={TopStars} className='creations-stars' /> */}

      {/* <div className='creations-options-container'> */}

      <div className='creation-type' id='crochet' >
        <div className='creation-image-container'>
          <img src={Crochet} className='creation-type-image' />
        </div>
        <Link to='/creations/crochet' className='creation-link'>
          <p className='creation-label pointer'>
            crochet →
          </p>
        </Link>
      </div>

      <div className='creation-type' id='sketchbook' >
        <div className='creation-image-container'>
          <img src={Sketchbook} className='creation-type-image' />
        </div>
        <Link to='/creations/sketchbook' className='creation-link'>
          <p className='creation-label pointer'>
            sketchbook →
          </p>
        </Link>
      </div>

      <div className='creation-type' id='scrapbook' >
        <div className='creation-image-container'>
          <img src={Scrapbook} className='creation-type-image' />
        </div>
        <Link to='/creations/scrapbooks' className='creation-link'>
          <p className='creation-label pointer'>
            scrapbooks →
          </p>
        </Link>
      </div>

      {/* </div> */}

      {/* <img src={BottomStars} className='creations-stars' /> */}

    </div>
  )
}