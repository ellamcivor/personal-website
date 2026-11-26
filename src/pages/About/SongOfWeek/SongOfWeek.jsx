import './SongOfWeek.css'
import { CDPlayer } from './CDPlayer/CDPlayers'

export function SongOfWeek() {
  return (
    <div className='screen song-of-week'>
      <CDPlayer />
      <h2 className='song-of-week-header'>
        <span className='song-word'>song</span> 
        <br/>
        of the week
      </h2>
    </div>
  )
}