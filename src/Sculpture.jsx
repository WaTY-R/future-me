// Contours in the 1254 × 1254 source image. Share one decoded texture between
// the floor, cast backing, bevel and steel face. The red seam joins the plates.
const texture = import.meta.env.BASE_URL + 'waty.webp'
const crown = '92,378 324,338 443,566 523,355 588,300 733,274 830,440 885,284 953,237 1160,196 1170,198'
const sole = '1167,249 1006,764 961,821 744,869 636,686 577,850 549,903 309,959 54,453 80,402'
const seam = '80,402 351,904 577,850 666,602 792,813 1006,764 1167,244'
const face = '92,378 324,338 476,635 588,300 733,274 878,542 953,237 1160,196 1001,731 841,765 679,484 563,817 375,860'
const reverse = points => points.split(' ').reverse().join(' ')
const relative = points => points.split(' ').map(pair =>
  pair.split(',').map(n => (n * 100 / 1254).toFixed(3) + '%').join(' '))
const cut = points => ({ clipPath: 'polygon(evenodd, ' + relative(points).join(', ') + ')' })
const path = { offsetPath: 'shape(from ' + relative(seam).join(', line to ') + ')' }
const outside = cut('0,0 1254,0 1254,1254 0,1254 0,0 ' + crown + ' ' + sole + ' 92,378')
const back = cut(sole + ' ' + seam)
const bevel = cut(crown + ' ' + reverse(seam) + ' 92,378 ' + face + ' 92,378')
const front = cut(face)

function Dial() {
  return (
    <div className="dial">
      <svg viewBox="0 0 1254 1254" fill="none" stroke="currentColor">
        <g transform="translate(627 566)">
          <circle r="470" strokeDasharray="2 10.305" strokeWidth="9" />
          <circle r="452" strokeDasharray="380 52 84 110 346 120 84 244" strokeWidth="1.4" />
          <path d="M-588 0h105m966 0h105M0 -520v44M0 473v44" strokeWidth="2" />
          <path d="M-578 0h24m-12 -12v24M554 0h24m-12 -12v24M-12 -509h24M-12 509h24" strokeWidth="3"/>
        </g>
      </svg>
      <svg className="caliper" viewBox="0 0 1254 1254" fill="none">
        <circle cx="627" cy="566" r="487" strokeDasharray="84 700 22 254 124 346" strokeWidth="3" />
      </svg>
    </div>
  )
}

export default function Sculpture() {
  return (
    <div className="sculpture" aria-hidden="true">
      <img className="foundry" style={outside} src={texture} alt="" fetchPriority="high" />
      <div className="reflection" />
      <Dial />
      <div className="scene">
        <div className="rotor">
          <img className="backing" style={back} src={texture} alt="" />
          <img className="bevel" style={bevel} src={texture} alt="" />
          <div className="face" style={front}>
            <img src={texture} alt="" />
            <div className="glint" />
          </div>
          <svg className="power" viewBox="0 0 1254 1254" fill="none" strokeLinejoin="round">
            <polyline points={seam} stroke="#ff1700" strokeWidth="12" opacity=".24" />
            <polyline className="conductor" points={seam} pathLength="100" stroke="#ff4b28" strokeWidth="3" />
          </svg>
          <i className="spark" style={path} />
        </div>
      </div>
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} className="ember" style={{
          left: (i * 37 % 97) + '%', top: (26 + i * 31 % 65) + '%',
          animationDelay: -i * 1.53 + 's', animationDuration: (6 + i % 5) + 's',
        }} />
      ))}
    </div>
  )
}
