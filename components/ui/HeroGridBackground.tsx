'use client'

import { useState } from 'react'

// 16 colores únicos — cada uno aparece exactamente 2 veces en los 32 tiles
// Disposición diseñada para evitar patrones obvios (ningún color adyacente repetido)
const TILES = [
  '#C8102E', '#2C3A4A', '#3DC98A', '#F2EDE4', '#2C188A', '#D4982A', '#E83560', '#7BBFBC',
  '#F5A623', '#8535C2', '#1A1A2E', '#3F62D8', '#B85E3C', '#2D8B82', '#C8A830', '#4B7FA8',
  '#2D8B82', '#F2EDE4', '#E83560', '#1A1A2E', '#C8A830', '#3F62D8', '#7BBFBC', '#8535C2',
  '#4B7FA8', '#C8102E', '#2C3A4A', '#D4982A', '#3DC98A', '#F5A623', '#2C188A', '#B85E3C',
]

function Tile({ color }: { color: string }) {
  const [lit, setLit] = useState(false)

  return (
    <div
      onMouseEnter={() => setLit(true)}
      onMouseLeave={() => setLit(false)}
      style={{
        backgroundColor: color,
        filter: lit ? 'brightness(1.4) saturate(1.15)' : 'brightness(1)',
        transition: 'filter 0.18s ease',
        cursor: 'default',
      }}
    />
  )
}

export default function HeroGridBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gridTemplateRows: 'repeat(4, 1fr)',
      }}
      aria-hidden="true"
    >
      {TILES.map((color, i) => (
        <Tile key={i} color={color} />
      ))}
    </div>
  )
}
