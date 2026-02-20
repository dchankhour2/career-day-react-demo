import React from 'react'

const steps = [
  { key: 'you', label: 'You', emoji: '🧑‍💻' },
  { key: 'browser', label: 'Browser', emoji: '🌐' },
  { key: 'internet', label: 'Internet', emoji: '☁️' },
  { key: 'server', label: 'Server', emoji: '🖥️' },
  { key: 'computer', label: 'Computer', emoji: '⚙️' },
]

export default function ComputerFlow() {
  return (
    <div className="card" style={{marginTop:12}}>
      <h3>How a computer receives tasks</h3>

      <p style={{marginTop:6, marginBottom:10}}>
        A simple view of what happens when you click or type: the browser sends
        a request, it travels over the internet, a server may respond, and your
        computer runs the instructions.
      </p>

      <div className="computer-flow" aria-hidden>
        {steps.map((s, i) => (
          <React.Fragment key={s.key}>
            <div className="flow-step">
              <div className="flow-emoji">{s.emoji}</div>
              <div className="flow-label">{s.label}</div>
            </div>

            {i < steps.length - 1 && (
              <div className="flow-arrow" aria-hidden>→</div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
