import React from 'react'
import ComputerFlow from './ComputerFlow'
import { ComputerIcon, WebIcon, CodeIcon } from './Illustrations'

function Card({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="mini-card">
      <div className="card-header">
        {icon && <div className="card-icon">{icon}</div>}
        <h3>{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  )
}

export default function Info() {
  return (
    <div className="info-list">
      <Card title="What is a computer?" icon={<ComputerIcon />}>
        A computer is a machine that follows instructions to do tasks. It can do
        math, play games, and show websites.
      </Card>
      <Card title="What is the web?" icon={<WebIcon />}>
        The web is many pages connected together. When you open a website, your
        browser asks a server for files and shows them.
      </Card>

      <Card title="How sites are made" icon={<CodeIcon />}>
        People write code (HTML, CSS, JavaScript) that tells the browser what to
        show and how it should behave.
      </Card>

      <ComputerFlow />
    </div>
  )
}
