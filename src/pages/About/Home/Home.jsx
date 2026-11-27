import './Home.css'
import Me from './images/me.PNG'
import Stars from './images/stars.png'

export function Home() {
  return (
    <section className='screen home-container light-pink-background'>
      <div className='screen-content home-content'>
        <h1 className='home-title'>ella mcivor</h1>
        <p>
          Hello! My name is Ella and welcome to my website!,
          I am a 25-year-old software developer and artist
          based in Toronto, Ontario. I created this website
          as a space to bring together my interest, projects,
          and ideas in one place.
        </p>
        <img src={Me} className='self-photo' />
        <img src={Stars} className='home-stars' />
      </div>
    </section>
  )
}