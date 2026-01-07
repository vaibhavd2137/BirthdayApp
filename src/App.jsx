import React from 'react'
import './App.css'
import './index.css'
import Landing from './components/Landing'
import Wish from './components/Wish'
import MusicPlayer from './components/MusicPlayer'

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl">
        <Landing />
        <main className="mt-12 space-y-16">
          <section id="wish" className="fade-in-up">
            <Wish />
          </section>
        </main>
          <MusicPlayer />
      </div>
    </div>
  )
}

export default App
