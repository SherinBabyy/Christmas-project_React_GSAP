import { useEffect, useRef, useState } from 'react'
import { IoVolumeHighOutline, IoVolumeMuteOutline } from 'react-icons/io5'
import christmasMusic from '../assets/bgMusic.mp3'
import './BackgroundMusic.css'

function BackgroundMusic() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    audio.volume = 0.15

    const startMusic = () => {
      audio.play().catch(() => {})
    }

    startMusic()

    document.addEventListener("click", startMusic, { once: true })

    return () => {
      document.removeEventListener("click", startMusic)
      audio.pause()
    }
  }, [])

  const toggleMusic = async (e) => {
    e.stopPropagation()

    const audio = audioRef.current

    if (audio.paused) {
      try {
        await audio.play()
      } catch (error) {
        console.error(error)
      }
    } else {
      audio.pause()
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={christmasMusic}
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <button
        className="music-button"
        onClick={toggleMusic}
        aria-label={playing ? "Mute music" : "Play music"}
      >
        {playing
          ? <IoVolumeHighOutline />
          : <IoVolumeMuteOutline />
        }
      </button>
    </>
  )
}

export default BackgroundMusic