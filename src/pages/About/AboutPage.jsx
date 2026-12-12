import { useEffect } from 'react'
import './AboutPage.css'
import { Home } from './Home/Home'
import { FavouriteBooks } from './FavouriteBooks/FavouriteBooks'
import { SongOfWeek } from './SongOfWeek/SongOfWeek'
import { Essentials } from './Essentials/Essentials'
import { Hobbies } from './Hobbies/Hobbies'

export function AboutPage() {
  useEffect(() => {
    document.title = "Home - Ella McIvor"
  }, [])

  return (
    <div className='page about-page'>
      <Home />
      <FavouriteBooks />
      <SongOfWeek />
      <Essentials />
      <Hobbies />
    </div>
  )
}