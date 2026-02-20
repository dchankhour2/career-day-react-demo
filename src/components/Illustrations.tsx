import React from 'react'

export function RobotIllustration({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="18" width="44" height="30" rx="4" fill="#e6eef9" stroke="#2563eb" />
      <rect x="20" y="8" width="24" height="12" rx="3" fill="#fff" stroke="#2563eb" />
      <circle cx="26" cy="30" r="3" fill="#2563eb" />
      <circle cx="38" cy="30" r="3" fill="#2563eb" />
      <rect x="28" y="36" width="8" height="6" rx="1" fill="#2563eb" />
      <rect x="8" y="46" width="12" height="6" rx="2" fill="#cfe6ff" />
      <rect x="44" y="46" width="12" height="6" rx="2" fill="#cfe6ff" />
    </svg>
  )
}

export function RocketIllustration({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6c6 0 12 6 12 12 0 6-6 12-12 12S20 24 20 18 26 6 32 6z" fill="#ffedd5" stroke="#fb923c"/>
      <path d="M24 28c0 8 8 18 8 18s8-10 8-18" fill="#fff7ed" stroke="#fb923c"/>
      <circle cx="32" cy="16" r="3" fill="#fb923c" />
      <path d="M18 44c6 4 28 4 36 0-4 6-12 10-18 10s-14-4-18-10z" fill="#fecaca" stroke="#fb7185"/>
    </svg>
  )
}

export function CatIllustration({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="34" r="16" fill="#fff1f2" stroke="#fb7185"/>
      <path d="M20 24l6-8 6 6 6-6 6 8" fill="#fff1f2" stroke="#fb7185"/>
      <circle cx="26" cy="34" r="2" fill="#111"/>
      <circle cx="38" cy="34" r="2" fill="#111"/>
      <path d="M28 42c2 2 6 2 8 0" stroke="#111" strokeLinecap="round" strokeWidth="1.5" fill="none"/>
    </svg>
  )
}

export function StarIllustration({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,8 38,28 60,28 42,40 48,60 32,48 16,60 22,40 4,28 26,28" fill="#fff7ed" stroke="#f59e0b"/>
    </svg>
  )
}

export function BrainIllustration({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 32c0-8 4-12 12-12s12 4 12 12-4 16-12 16S20 40 20 32z" fill="#eef2ff" stroke="#7c3aed"/>
      <path d="M28 20c-4 2-6 6-6 12" stroke="#7c3aed" fill="none"/>
      <path d="M36 44c4-2 6-6 6-12" stroke="#7c3aed" fill="none"/>
    </svg>
  )
}

export default null

export function ComputerIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="14" width="48" height="30" rx="3" fill="#eef2ff" stroke="#7c3aed" />
      <rect x="18" y="46" width="28" height="6" rx="2" fill="#e9d5ff" />
      <circle cx="20" cy="20" r="2" fill="#7c3aed" />
    </svg>
  )
}

export function WebIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" fill="#e6f7ff" stroke="#0ea5e9" />
      <path d="M10 32h44" stroke="#0ea5e9" strokeWidth="1.5" />
      <path d="M32 10v44" stroke="#0ea5e9" strokeWidth="1.5" />
    </svg>
  )
}

export function CodeIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="12" width="48" height="40" rx="4" fill="#fff7ed" stroke="#f59e0b" />
      <polyline points="24,26 18,32 24,38" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="40,26 46,32 40,38" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
