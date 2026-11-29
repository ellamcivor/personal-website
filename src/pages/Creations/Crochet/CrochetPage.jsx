import './CrochetPage.css'
import crochetData from '../data/crochetProjects.json'

export function CrochetPage() {
  return (
    <div className='page crochet-page green-background'>
      <div className='crochet-content'>

        <h2 className='crochet-title'>crochet</h2>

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