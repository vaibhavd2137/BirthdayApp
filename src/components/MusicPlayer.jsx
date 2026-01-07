import React, { useEffect, useRef } from 'react'
import defaultSong from '../assets/happy-birthday-357371.mp3'

// Hidden, event-driven music player. Listens for `play-birthday-music` and `stop-birthday-music` events.
export default function MusicPlayer() {
  const audioRef = useRef(null)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.preload = 'auto'
    a.loop = false
    a.volume = 0.85

    const playHandler = async () => {
      try {
        await a.play()
      } catch (err) {
        // playback may be blocked until user interaction; ignore
        console.warn('Playback blocked or failed', err)
      }
    }

    const stopHandler = () => {
      a.pause()
      a.currentTime = 0
    }

    window.addEventListener('play-birthday-music', playHandler)
    window.addEventListener('stop-birthday-music', stopHandler)

    return () => {
      window.removeEventListener('play-birthday-music', playHandler)
      window.removeEventListener('stop-birthday-music', stopHandler)
    }
  }, [])

  return (
    <audio ref={audioRef} src={defaultSong} style={{ display: 'none' }} />
  )
}
