import React, { useState } from 'react'
import {
  RobotIllustration,
  RocketIllustration,
  CatIllustration,
  StarIllustration,
  BrainIllustration,
} from './Illustrations'

export default function Playground() {
  const [title, setTitle] = useState('My Awesome Web Page')
  const [bg, setBg] = useState('#fef3c7')
  const [emoji, setEmoji] = useState('🤖')
  const [message, setMessage] = useState( "lovesoccer")

  return (
    <div className="playground">
      <h2>Live Playground</h2>

      <div className="controls">
        <label>
          Page Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>

        <label>
          Background
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
        </label>

        <label>
          Emoji
          <select value={emoji} onChange={(e) => setEmoji(e.target.value)}>
            <option>🤖</option>
            <option>🐱</option>
            <option>🚀</option>
            <option>🌟</option>
            <option>🧠</option>
          </select>
        </label>

        <label>
          Message
          <input value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
      </div>

      <div className="preview" style={{ backgroundColor: bg }}>
        <div className="preview-container">
          <div className="illustration">
            {emoji === '🤖' && <RobotIllustration />}
            {emoji === '🐱' && <CatIllustration />}
            {emoji === '🚀' && <RocketIllustration />}
            {emoji === '🌟' && <StarIllustration />}
            {emoji === '🧠' && <BrainIllustration />}
          </div>

          <div className="preview-body">
            <h3>{emoji} {title}</h3>
            <p color='red'>{message}</p>
          </div>
        </div>
      </div>

      <div className="hint">
        Try changing the title or color — the preview updates instantly.
      </div>
    </div>
  )
}
