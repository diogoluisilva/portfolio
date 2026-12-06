import PropTypes from 'prop-types'
import { useMemo } from 'react'

/** Small seeded PRNG so the network looks identical on every render. */
function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const NODE_COUNT = 34
const LINK_DISTANCE = 22

function buildNetwork() {
  const rand = mulberry32(7)
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
    id: i,
    x: rand() * 100,
    y: rand() * 100,
    r: 0.25 + rand() * 0.35,
    hot: rand() > 0.72,
    delay: rand() * 4,
  }))
  const links = []
  nodes.forEach((a, i) => {
    nodes.slice(i + 1).forEach((b) => {
      if (Math.hypot(a.x - b.x, a.y - b.y) < LINK_DISTANCE) links.push([a, b])
    })
  })
  return { nodes, links }
}

/** Decorative network graph (aria-hidden). Coordinates are in a 100x100 viewBox. */
export default function HeroBackground({ className }) {
  const { nodes, links } = useMemo(buildNetwork, [])
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="rgb(255 255 255 / 9%)" strokeWidth="0.12">
        {links.map(([a, b]) => (
          <line key={`${a.id}-${b.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      {nodes.map((n) => (
        <circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={n.hot ? '#e01e2b' : 'rgb(255 255 255 / 35%)'}
          style={n.hot ? { animation: `pulse 3.5s ease-in-out ${n.delay}s infinite` } : undefined}
        />
      ))}
    </svg>
  )
}

HeroBackground.propTypes = { className: PropTypes.string }
