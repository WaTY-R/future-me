import { useId } from 'react'

const turn = Math.PI * 2
const series = (count, draw) => Array.from({ length: count }, (_, i) => draw(i / count * turn, i)).join('')
const point = (x, y) => x.toFixed(1) + ' ' + y.toFixed(1)
const polar = (r, t) => point(r * Math.cos(t), r * Math.sin(t))

// Batch the line work into paths rather than mounting hundreds of individual marks.
const blades = series(20, a => 'M' + polar(130, a) +
  'Q' + polar(80, a + .1) + ' ' + polar(34, a + .7) +
  'Q' + polar(88, a + .32) + ' ' + polar(130, a + .24) + 'Z')
const bolts = series(12, a => 'M' + polar(151, a) + 'm-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0')
const fins = series(112, a => 'M' + polar(144, a) + 'L' + polar(172, a))

export function Blueprint() {
  const id = useId()
  return (
    <svg className="more-blueprint" viewBox="0 0 530 500" fill="none" stroke="currentColor" aria-hidden="true">
      <defs>
        <g id={id}>
          <circle r="175" fill="var(--more-paper)" />
          <circle r="167" />
          <circle r="135" />
        </g>
      </defs>
      <path d="M0 247H530M263 0V500M99 67V427M427 67V427M60 106L463 392M60 392L463 106" strokeDasharray="5 6" opacity=".45" />
      <path d="M263 12V487" stroke="#c02217" strokeWidth="2" strokeDasharray="8 6" />
      <g transform="translate(263 250)">
        {['base', 'fan', 'rim'].map((part, i) => (
          <g className={'more-draft more-' + part} key={part}>
            <g transform="matrix(.96 -.16 .27 .46 0 0)" strokeWidth="1.8">
              <use href={'#' + id} x="-6" y="22" />
              <use href={'#' + id} x="-3" y="11" />
              <use href={'#' + id} />
              {i === 0 && <path d={fins} strokeWidth="5" />}
              {i === 1 && <path d={blades} fill="currentColor" />}
              {i === 2 && <>
                <circle r="139" stroke="#de3025" strokeWidth="6" />
                <circle r="126" strokeDasharray="2 4" strokeWidth="9" />
                <path d={bolts} />
              </>}
              {i < 2 && <circle r="29" strokeWidth="9" stroke="#d2261b" />}
            </g>
            <path d="M143 -14l42 -40h60" />
            <circle cx="143" cy="-14" r="4" fill="currentColor" />
            <text x="210" y="-61" fill="currentColor" stroke="none">0{3 - i}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

// Three projections of a swept cross-section. The accent ribs and the mesh
// are separate so the light can move without redrawing the geometry.
function project(mode, u, v) {
  const c = Math.cos, s = Math.sin
  if (mode === 0) {
    const r = 154 + 67 * c(v)
    const z = 86 * s(v + u * 2)
    return point(r * c(u + v * .13), .76 * r * s(u + v * .13) + z * .68)
  }
  if (mode === 1) {
    const square = a => Math.sign(a) * Math.abs(a) ** .43
    const t = u / turn - .5
    const angle = t * 1.85 + .5
    const x = 142 * square(c(v)), z = 142 * square(s(v))
    return point(x * c(angle) - z * s(angle), 300 * t + .39 * (x * s(angle) + z * c(angle)))
  }
  const r = 125 + 49 * c(v)
  return point(r * c(u * 2) + 80 * c(u), r * s(u * 2) - 72 * s(u) + 30 * s(v))
}

const projections = [0, 1, 2].map(mode => {
  const paths = ['', '']
  series(80, (u, index) => {
    const slice = series(56, (v, j) => (j ? 'L' : 'M') + project(mode, u, v)) + 'Z'
    paths[index % 20 < 5 ? 1 : 0] += slice
    return ''
  })
  return paths
})

export function Projection({ index }) {
  const [mesh, light] = projections[index]
  return (
    <svg className="more-projection" viewBox="-260 -260 520 520" fill="none" aria-hidden="true">
      <g stroke="currentColor" opacity=".34">
        <path d="M-260 0H260M0-260V260" strokeDasharray="2 5" />
        <circle r="244" strokeWidth="8" strokeDasharray="1 9" />
        <circle r="233" />
      </g>
      <g className="more-mesh">
        <path d={mesh} stroke="currentColor" strokeWidth="1.35" opacity=".76" />
        <path d={light} stroke="var(--more-light)" strokeWidth="2" />
      </g>
    </svg>
  )
}
