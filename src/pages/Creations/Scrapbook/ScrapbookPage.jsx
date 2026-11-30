import './ScrapbookPage.css'
import scrapbookData from '../data/scrapbookData.json'

export function ScrapbookPage() {
  return (
    <div className='page scrapbook-page green-background'>
      <div className='scrapbook-content'>

        <h2 className='scrapbook-title'>scrapbook</h2>

        <div className='scrapbook-grid'>

          {scrapbookData.map((scrapbook) => (
            <div className='scrapbook-container'>
              <img src={scrapbook.cover} className='scrapbook-image' />
              <p className='scrapbook-label'>{scrapbook.title}</p>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}