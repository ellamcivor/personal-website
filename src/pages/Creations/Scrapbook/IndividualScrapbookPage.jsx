import { useParams } from 'react-router';
import './IndividualScrapbookPage.css';
import { FlipBook } from './FlipBook'
import scrapbookData from '../data/scrapbookData.json'

export function IndividualScrapbookPage() {
  const { scrapbookId } = useParams();

  const scrapbook = scrapbookData.find(
    (item) => item.id === scrapbookId
  )

  if (!scrapbook) {
    return <h2>Scrapbook not found!</h2>
  }

  return (
    <div className='page individual-scrapbook-page green-background'>
      {/* {scrapbook.title} */}
      <FlipBook pages={scrapbook.pages} />
      <div className='individual-scrapbook-title-container'>
        <h2>{scrapbook.title}</h2>
      </div>
    </div>
  )
}