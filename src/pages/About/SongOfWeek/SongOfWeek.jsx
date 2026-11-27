import './SongOfWeek.css'
import { CDPlayer } from './CDPlayer/CDPlayers'
import Stars from './images/stars.png'

export function SongOfWeek() {
  return (
    <div className='screen song-of-week'>
      <div className='screen-content song-of-week-content'>
        <CDPlayer />
        <h2 className='song-of-week-header'>
          <span className='song-word'>song</span>
          <br />
          of the week
        </h2>
        <img src={Stars} className='song-of-week-stars' />
      </div>
    </div>
  )
}