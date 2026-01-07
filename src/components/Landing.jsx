import React, { useEffect, useRef } from 'react'

export default function Landing() {
  useEffect(() => {
    // small runtime: create a few confetti pieces with randomized positions
    const root = document.getElementById('root')
    if (!root) return

    const confettiContainer = document.createElement('div')
    confettiContainer.style.position = 'absolute'
    confettiContainer.style.inset = '0'
    confettiContainer.style.pointerEvents = 'none'

    for (let i = 0; i < 18; i++) {
      const el = document.createElement('div')
      el.className = 'confetti-piece'
      el.style.left = Math.random() * 100 + '%'
      el.style.background = ['#F97316', '#FB7185', '#60A5FA', '#FDE68A'][i % 4]
      el.style.animationDelay = (Math.random() * 1.5) + 's'
      el.style.transform = `rotate(${Math.random() * 360}deg)`
      el.style.top = (Math.random() * -20) + 'vh'
      el.style.opacity = '' + (0.6 + Math.random() * 0.4)
      confettiContainer.appendChild(el)
    }

    root.appendChild(confettiContainer)

    const t = setTimeout(() => {
      confettiContainer.remove()
    }, 7000)

    return () => {
      clearTimeout(t)
      confettiContainer.remove()
    }
  }, [])

  // Gift button component placed here so it can access the same DOM root
  function Gift() {
    const giftRef = useRef(null)

    const handleOpen = () => {
      window.dispatchEvent(new CustomEvent('play-birthday-music'))
      const root = document.getElementById('root')
      if (root) {
        // cake pop
        const cake = root.querySelector('.cake')
        if (cake) {
          cake.classList.add('pop')
          setTimeout(() => cake.classList.remove('pop'), 900)
        }

        // speed up balloons
        const celebrate = root.querySelector('.celebrate')
        if (celebrate) {
          celebrate.classList.add('burst')
          setTimeout(() => celebrate.classList.remove('burst'), 4000)
        }

        // confetti burst
        const confettiContainer = document.createElement('div')
        confettiContainer.style.position = 'absolute'
        confettiContainer.style.inset = '0'
        confettiContainer.style.pointerEvents = 'none'
        for (let i = 0; i < 40; i++) {
          const el = document.createElement('div')
          el.className = 'confetti-piece'
          el.style.left = Math.random() * 100 + '%'
          el.style.background = ['#F97316', '#FB7185', '#60A5FA', '#FDE68A', '#34D399'][i % 5]
          el.style.animationDelay = (Math.random() * 0.5) + 's'
          el.style.transform = `rotate(${Math.random() * 360}deg)`
          el.style.top = (Math.random() * -15) + 'vh'
          el.style.opacity = '' + (0.7 + Math.random() * 0.3)
          el.style.width = (6 + Math.random() * 10) + 'px'
          el.style.height = (8 + Math.random() * 12) + 'px'
          confettiContainer.appendChild(el)
        }
        root.appendChild(confettiContainer)
        setTimeout(() => confettiContainer.remove(), 4500)
      }

      // visual gift open animation
      const btn = giftRef.current
      if (btn) {
        btn.classList.add('opened')
        setTimeout(() => btn.classList.remove('opened'), 4200)
      }
    }

    return (
      <button ref={giftRef} onClick={handleOpen} className="gift-btn inline-flex items-center gap-3 focus:outline-none">
        <span className="gift-visual" aria-hidden>
          <span className="gift-lid" />
          <span className="gift-box" />
          <span className="gift-ribbon" />
        </span>
        <span className="font-medium text-white">Open your gift</span>
      </button>
    )
  }

  return (
    <header className="w-full section-card relative overflow-visible flex flex-col md:flex-row items-center gap-8 md:gap-12">
      <div className="flex-1 text-center md:text-left">
        <div className="fade-in-up">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-primary/60 to-accent/50 shadow-sm">
            <span className="cake pop">🎂</span>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Happy Birthday — a little surprise</h1>
          </div>

          <p className="mt-6 text-gray-600 max-w-xl">
            Wishing you a day filled with laughter, warm memories, and small delightful surprises. Scroll down to see moments, photos and a personal letter from the heart.
          </p>

          <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
            {/* Gift button with visual box and ribbon */}
            <Gift />
            <a href="#wish" className="text-sm text-gray-500 hover:text-gray-700">Open the wish</a>
          </div>
        </div>
      </div>

      <figure className="flex-1 flex justify-center md:justify-end fade-in-up">
        <div className="w-56 h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-yellow-50 to-orange-50 flex items-center justify-center">
          <img src="https://m.media-amazon.com/images/I/71Azx7QXPLL.jpg" alt="Birthday" className="w-full h-full object-cover" />
        </div>
      </figure>

      {/* Floating balloons placed across the header to add playful motion */}
      <div className="celebrate">
        <span className="balloon" style={{ left: '8%', background: '#FDBA74', animationDelay: '0.2s', width: 40, height: 56 }} />
        <span className="balloon" style={{ left: '26%', background: '#FDE68A', animationDelay: '0.6s', width: 36, height: 50 }} />
        <span className="balloon" style={{ left: '46%', background: '#FB7185', animationDelay: '0.9s', width: 48, height: 66 }} />
        <span className="balloon" style={{ left: '68%', background: '#60A5FA', animationDelay: '0.4s', width: 38, height: 54 }} />
        <span className="balloon" style={{ left: '86%', background: '#F97316', animationDelay: '0.8s', width: 34, height: 48 }} />
      </div>
    </header>
  )
}
