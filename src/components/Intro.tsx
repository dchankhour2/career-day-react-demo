import React from 'react'
import { RobotIllustration } from './Illustrations'

export default function Intro() {
  return (
    <div className="card">
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <RobotIllustration size={180} />
        <div>
          <h2>cats are cute and dogs are cute  all pets are cute and cats can land on thar feet and dogs cant land on thar feet so cats are the same to dogs!</h2>
          <p className="subtitle" style={{margin:0}}>A friendly intro to computers and web apps</p>
        </div>
      </div>

      <p style={{marginTop:12}}>
        Today we'll learn what computers and the web do, and build a tiny web app
        together. Use the interactive playground on the right to make changes and
        see them update live.
      </p>
      <ul>
        <li>Computers follow instructions (programs).</li>
        <li>The web shows pages made of text, pictures, and code.</li>
        <li>Developers write code that the browser runs to show websites.</li>
      </ul>
    </div>
  )
}
