import { useEffect } from 'react'
import { Link } from 'react-router'
import './ScrapbookPage.css'
import scrapbookData from '../data/scrapbookData.json'

export function ScrapbookPage() {
  useEffect(() => {
    document.title = "Scrapbooks - Ella McIvor"
  }, [])

  return (
    <div className='page scrapbook-page green-background'>
      <div className='scrapbook-content'>

        <h2>scrapbooks</h2>

        <div className='scrapbook-grid'>

          {scrapbookData.map((scrapbook) => (
            <Link
              to={`/creations/scrapbooks/${scrapbook.id}`}
              className='scrapbook-container'
              key={scrapbook.id}
            >
              <img src={scrapbook.cover} className='scrapbook-image' />
              <p className='scrapbook-label'>{scrapbook.title}</p>
            </Link>
          ))}

        </div>
      </div>
    </div>
  )
}