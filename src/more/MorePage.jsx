import { useId, useRef, useState } from 'react'
import { useMotion } from '../Controls'
import { Coupler, Engine } from './Engine'
import { Blueprint, Projection } from './Drawings'
import { useSequence } from './useSequence'
import './more.css'

const chapters = ['Connection', 'Evolution', 'Possibilities']
const steps = [
  ['Ask', 'If someone opens this page on a phone, what should they notice first?'],
  ['Explore', 'I’d try two versions. One starts with the words. The other starts with the engine.'],
  ['Refine', 'I’d show both to someone, ask what stayed with them, then cut what got in the way.'],
]
const directions = [
  {
    label: 'Understand', title: <>See every<br />frame.</>,
    text: 'I’d like to take a second of motion apart, frame by frame, until I can tell why a movement feels heavy or light.',
  },
  {
    label: 'Create', title: <>Make it<br />move.</>,
    text: 'What if I built a little tool where you could change the timing of a movement and feel the difference straight away?',
  },
  {
    label: 'Together', title: <>Trade<br />places.</>,
    text: 'I’d love to start a design, hand it to Suren halfway through and finish one of his in return. What would we keep? What would we change?',
  },
]

function Arrow({ direction = 'down' }) {
  return (
    <svg className={'more-arrow more-' + direction} aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M2 12h19m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function Header({ motion }) {
  return (
    <header className="more-header">
      <a className="more-home" href="#/" aria-label="Future / Me — Home, back to start">
        <img src={import.meta.env.BASE_URL + 'mark.svg'} alt="" width="42" height="28" />
        <span>Future <b>/</b> Me</span>
        <span className="more-back"><Arrow direction="left" /> Home</span>
      </a>
      <nav aria-label="Chapters">
        {chapters.map(label => <a key={label} href={'#more-' + label.toLowerCase()}>{label}</a>)}
      </nav>
      {motion.reduced ? <span className="more-motion">Motion off</span> : (
        <button type="button" className="more-motion" aria-label="Motion"
          aria-pressed={motion.enabled} onClick={motion.toggle}>
          <span aria-hidden="true"><i /><i /><i /><i /><i /></span>
          Motion {motion.enabled ? 'on' : 'off'}
        </button>
      )}
    </header>
  )
}

function Opening() {
  const [split, setSplit] = useState(false)
  return (
    <section className="more-hero" data-scene="hero" data-intro="" aria-labelledby="more-title"
      onAnimationEnd={event => {
        if (event.animationName === 'more-arrive') event.currentTarget.removeAttribute('data-intro')
      }}>
      <div className="more-stage" aria-hidden="true">
        <div className="more-grid" />
        <div className="more-beam" />
        <Engine split={split} />
        <div className="more-particles">
          {Array.from({ length: 11 }, (_, i) => <i key={i} style={{ '--more-i': i }} />)}
        </div>
        <div className="more-legend"><i /> FE–01 <span>/</span> Future engine</div>
      </div>
      <div className="more-intro">
        <p className="more-label">Davit Ayvazyan <span>/</span> WaTY</p>
        <h1 id="more-title" aria-label="In the making.">
          <span aria-hidden="true"><i>In</i> <i>the</i></span>
          <span aria-hidden="true"><i>Making</i><i>.</i></span>
        </h1>
        <p className="more-copy">I’m Davit. I’m learning as I go, and imagining what Suren and I could build next.</p>
        <a className="more-action" href="#more-connection">Enter the story <Arrow /></a>
      </div>
      <div className="more-console">
        <span className="more-code">WaTY <b>×</b> RZY</span>
        <div className="more-rule" />
        <button type="button" className="more-split" onClick={() => setSplit(!split)}>
          <span aria-hidden="true">{split ? '−' : '+'}</span> {split ? 'Reassemble' : 'Exploded view'}
        </button>
      </div>
    </section>
  )
}

function ChapterLabel({ number }) {
  return <p className="more-label">0{number} <span>/</span> {chapters[number - 1]}</p>
}

function Connection() {
  return (
    <section className="more-connection more-chapter" id="more-connection" data-scene="connection"
      tabIndex={-1} aria-labelledby="more-connection-title">
      <div className="more-chapter-head">
        <div>
          <ChapterLabel number={1} />
          <h2 id="more-connection-title">Two names<span>.</span><br />One project<span>.</span></h2>
        </div>
        <p className="more-copy">I go by WaTY. Suren Ayvazyan goes by RZY. We’re making Future / Me together. What might start as a sketch from one of us could look completely different once the other gets hold of it.</p>
      </div>
      <div className="more-pair">
        <Coupler />
        {['WaTY', 'RZY'].map((handle, index) => (
          <div key={handle} className="more-plate">
            <div className="more-code" aria-hidden="true">FM–0{index + 1} <i /></div>
            <strong>{handle}</strong>
            <span>{index ? 'Suren' : 'Davit'} Ayvazyan</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Evolution() {
  return (
    <section className="more-evolution more-chapter" id="more-evolution" data-scene="evolution"
      tabIndex={-1} aria-labelledby="more-evolution-title">
      <div className="more-drawing">
        <ChapterLabel number={2} />
        <h2 id="more-evolution-title">How I’d learn<span>.</span></h2>
        <Blueprint />
      </div>
      <ol className="more-steps">
        {steps.map(([title, text], i) => (
          <li key={title} style={{ '--more-step': i }}>
            <span className="more-number" aria-hidden="true">0{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p className="more-copy">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Possibilities() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const id = useId()

  function moveTab(event, index) {
    const count = directions.length
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next].focus()
  }

  return (
    <section className="more-possibilities more-chapter" id="more-possibilities" data-scene="possibilities"
      tabIndex={-1} aria-labelledby="more-possibilities-title">
      <div className="more-panel-head">
        <ChapterLabel number={3} />
        <h2 id="more-possibilities-title">What if<span>?</span></h2>
      </div>
      <div className="more-tabs" role="tablist" aria-label="Possible directions">
        {directions.map(({ label }, i) => (
          <button className="more-tab" type="button" key={label} role="tab"
            id={id + '-tab-' + i} aria-selected={active === i} aria-controls={id + '-panel-' + i}
            tabIndex={active === i ? 0 : -1} ref={el => { tabRefs.current[i] = el }}
            onKeyDown={event => moveTab(event, i)} onClick={() => setActive(i)}>
            <span aria-hidden="true">0{i + 1}</span>{label}<Arrow direction="diagonal" />
          </button>
        ))}
      </div>
      <div className="more-deck" data-mode={active}>
        {directions.map(({ title, text, label }, i) => (
          <div className="more-panel" role="tabpanel" key={label}
            id={id + '-panel-' + i} aria-labelledby={id + '-tab-' + i}
            tabIndex={0} hidden={active !== i}>
            <div className="more-panel-copy">
              <h3>{title}</h3>
              <p className="more-copy">{text}</p>
            </div>
            <div className="more-model">
              {active === i && <Projection index={i} />}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Finale() {
  return (
    <footer className="more-finale" data-scene="finale">
      <Engine closing />
      <div className="more-end">
        <p className="more-label">WaTY <span>×</span> RZY</p>
        <h2>The next<br />frame<span>.</span></h2>
        <p className="more-copy">I don’t know what the next project will be. I hope we get to make it together.</p>
        <a className="more-action" href="#/"><Arrow direction="left" /> Back to the beginning</a>
      </div>
    </footer>
  )
}

export default function MorePage() {
  const root = useRef(null)
  const motion = useMotion()
  useSequence(root, motion.enabled)

  return (
    <article className="more-page" lang="en" ref={root} data-motion={motion.enabled} aria-labelledby="more-title">
      <a className="more-skip" href="#more-connection">Skip to the story</a>
      <Header motion={motion} />
      <Opening />
      <Connection />
      <Evolution />
      <Possibilities />
      <Finale />
    </article>
  )
}
