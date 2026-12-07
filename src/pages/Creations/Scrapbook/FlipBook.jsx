import HTMLFlipBook from 'react-pageflip'
import './FlipBook.css'

export function FlipBook({ pages }) {
  return (
    <div className='flipbook-container'>
      <HTMLFlipBook
        width={450}
        height={600}
        size="fixed"
        minWidth={450}
        maxWidth={450}
        minHeight={600}
        maxHeight={600}
        showCover={true}
        mobileScrollSupport={true}
        usePortrait={false}
      >
        {pages.map((page, index) => (
          <div className={`${page.number === '1' ? 'cover-page' : 'book-page'} pointer`} key={index}>
            <img src={page.src} alt={`Book page ${index + 1}`} />
          </div>
        ))}
      </HTMLFlipBook>
    </div>
  )
}