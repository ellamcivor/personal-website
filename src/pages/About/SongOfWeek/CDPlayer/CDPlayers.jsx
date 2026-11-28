import { useState, useRef } from 'react'
import './CDPlayer.css'
import CDImage from '../images/cd.PNG'

export function CDPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = async () => {
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (error) {
        console.error('Could not play audio:', error)
      }
    }
  }

  return (
    <div className="cd-player">
      <audio
        ref={audioRef}
        src="/music/song-of-the-week.mp3"
        onEnded={() => setIsPlaying(false)}
      />

      <img
        src={CDImage}
        className={`${isPlaying ? 'cd playing pause-cursor' : 'cd play-cursor'}`}
        onClick={togglePlay}
        alt="Song of the Week"
      />
    </div>
  )
}