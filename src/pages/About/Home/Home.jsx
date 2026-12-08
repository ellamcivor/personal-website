import './Home.css'
import Me from './images/me.PNG'
import Stars from './images/stars.png'

export function Home() {
  return (
    <section className='screen home-container light-pink-background'>
      <div className='screen-content home-content'>
        <h1 className='home-title'><span>ella</span> mcivor</h1>
        <p>
          Hello! I'm Ella, a software developer and artist based in
          Toronto, Ontario.
          I'm someone who loves learning, creating, and collecting
          little bits of inspiration from the world around me.
          I've created this website as a space to document the things I make,
          explore the things I'm interested in, and hold onto ideas and
          experiences I don't want to forget.
          A little archive of the things that make life interesting. Welcome!
        </p>
        <img src={Me} className='self-photo' />
        <img src={Stars} className='home-stars' />
      </div>
    </section>
  )
}