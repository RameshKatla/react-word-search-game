import { useState } from 'react'
import WordSearchGame from './components/WordSearchGame'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-purple-600 p-4 md:p-6">
      <header className="text-center text-white mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
          Word Search Game
        </h1>
        <p className="text-lg md:text-xl opacity-90">
          Enter words to create your custom word search puzzle!
        </p>
      </header>
      <main>
        <WordSearchGame />
      </main>
    </div>
  )
}

export default App
