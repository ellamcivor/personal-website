import './FavouriteBooks.css'
import Basket from './images/basket.png'
import favouriteBooks from './data/favouriteBooks.json'

export function FavouriteBooks() {
  return (
    <section className='screen favourite-books-container green-background'>
      <div className='screen-content favourite-books-content'>

        <h2 className='sideways-up'>favourite</h2>
        <img src={Basket} className='books-basket' />
        <h2 className='sideways-down'>books</h2>

        <div className='books-container'>
          {favouriteBooks.map((book) => (
            <a href={book.goodreadsURL} target="_blank" rel="noreferrer">
              <img src={book.imageURL} className='book' id={book.id} />
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}