import { useEffect } from 'react'
import './CrochetPage.css'
import crochetData from '../data/crochetProjects.json'

export function CrochetPage() {
  useEffect(() => {
    document.title = "Crochet - Ella McIvor"
  }, [])

  return (
    <div className='page crochet-page green-background'>
      <div className='crochet-content'>

        <h2>crochet</h2>

        <div className='crochet-grid'>

          {crochetData.map((item) => (
            <div className='crochet-item-container'>
              <div className='crochet-image-container'>
                <img src={item.src} className='crochet-image' />
              </div>
              <p className='crochet-label'>{item.name}</p>
            </div>
          ))}

        </div>

      </div>
    </div>
  )
}