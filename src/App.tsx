import React from 'react'
import Intro from './components/Intro'
import Info from './components/Info'
import Playground from './components/Playground'

export default function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Career Day — Computers & Web Demo</h1>
        <p className="subtitle">Interactive, kid-friendly introduction to building web apps</p>
      </header>

      <main className="app-main">
        <section className="left">
          <Intro />
          <Info />
        </section>

        <section className="right">
          <Playground />
        </section>
      </main>

      <footer className="app-footer">Made for Career Day — Have fun building!</footer>
    </div>
  )
}
