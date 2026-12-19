import { useEffect, useRef, useState } from 'react'
import { Arrow, Header, useMotion } from './Controls'
import './home.css'

const repository = 'https://github.com/WaTY-R/future-me'

function useChapters() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = document.querySelectorAll('.chapter')
    // The browser may resolve a shared fragment before React mounts its target.
    if (window.scrollY === 0 && location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target?.matches('.chapter')) target.scrollIntoView({ behavior: 'instant' })
    }
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.add('visible')
          setActive(target.id)
        }
      }
    }, { rootMargin: '-40% 0px -40% 0px' })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return active
}

function Sculpture({ animate }) {
  const frame = useRef(null)
  useEffect(() => {
    if (!animate || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const scene = frame.current
    function tilt({ clientX, clientY }) {
      const x = clientX / window.innerWidth - 0.5
      const y = clientY / window.innerHeight - 0.5
      scene.style.transform = `perspective(1000px) translate(${x * 22}px, ${y * 16}px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`
    }
    window.addEventListener('pointermove', tilt)
    return () => {
      window.removeEventListener('pointermove', tilt)
      scene.style.removeProperty('transform')
    }
  }, [animate])

  return (
    <div className="sculpture" aria-hidden="true">
      <div className="scene" ref={frame}>
        <img src={import.meta.env.BASE_URL + 'waty.webp'} alt="" fetchPriority="high" />
        <div className="reflection" />
      </div>
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} className="ember" style={{
          left: (i * 37 % 97) + '%', top: (26 + i * 31 % 65) + '%',
          animationDelay: -i * 1.53 + 's', animationDuration: (6 + i % 5) + 's',
        }} />
      ))}
    </div>
  )
}

function Intro({ animate }) {
  return (
    <section className="chapter intro" id="home" tabIndex={-1} aria-label="Introduction">
      <Sculpture animate={animate} />
      <div className="identity">
        <p className="eyebrow enter">Davit Ayvazyan</p>
        <h1 aria-label="WaTY">
          {'WaTY'.split('').map(letter => <span aria-hidden="true" key={letter}>{letter}</span>)}
          <span aria-hidden="true" className="period" />
        </h1>
        <p className="summary enter">A look at what I’m learning, what I’m building, and where I want to go next.</p>
        <div className="links enter">
          <a className="action" href="#about">About me <Arrow direction="down" /></a>
          <a className="text-link" href={repository}>GitHub <Arrow direction="diagonal" /></a>
        </div>
      </div>
      <div className="rail">
        <a href="#about"><Arrow direction="down" />Scroll to explore</a>
        <div className="rule" />
        <span className="index"><b>01</b> / 03</span>
      </div>
    </section>
  )
}

function Blueprint() {
  const [split, setSplit] = useState(false)
  return (
    <div className={'blueprint' + (split ? ' split' : '')}>
      <svg aria-hidden="true" viewBox="0 0 500 350" fill="none">
        <defs>
          <path id="w" d="M-192-120h80l40 144 40-144h64L72 24l40-144h80l-80 240H32L0 8l-32 112h-80z" />
        </defs>
        <g className="guides">
          <path d="M250 0v350M0 175h500M30 30l440 290M30 320 470 30" />
          <circle cx="250" cy="175" r="148" />
        </g>
        <g transform="translate(250 175) matrix(.96 -.26 .24 .52 0 0)">
          {Array.from({ length: 7 }, (_, i) => (
            <use key={i} href="#w" style={{ '--layer': 3 - i }} />
          ))}
        </g>
      </svg>
      <button type="button" onClick={() => setSplit(!split)} aria-pressed={split}>
        <span aria-hidden="true">{split ? '−' : '+'}</span> Exploded view
      </button>
    </div>
  )
}

function About() {
  return (
    <section className="chapter about" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="chapter-copy">
        <p className="eyebrow">02 / About</p>
        <h2 id="about-heading">I’m Davit<span>.</span></h2>
        <p>I go by WaTY online. I’m building Future&nbsp;/&nbsp;Me with Suren Ayvazyan, also known as RZY.</p>
        <p>The W comes from my handle. Switch to the exploded view to see the layer of red between the steel plates.</p>
        <a className="text-link" href="#future">What’s next <Arrow direction="down" /></a>
      </div>
      <Blueprint />
    </section>
  )
}

function Future() {
  return (
    <section className="chapter future" id="future" tabIndex={-1} aria-labelledby="future-heading">
      <div className="blades" aria-hidden="true"><i /><i /><i /></div>
      <div className="chapter-copy">
        <p className="eyebrow">03 / Future</p>
        <h2 id="future-heading">What’s next<span>?</span></h2>
        <p>What could I build a few years from now? In the next part of Future&nbsp;/&nbsp;Me, I imagine where my projects might take me and what I’d need to learn along the way.</p>
        <a className="action" href={import.meta.env.BASE_URL + 'more/'}>More about me <Arrow direction="diagonal" /></a>
      </div>
      <footer>
        <span>WaTY <b>×</b> RZY</span>
        <a href="#home">Back to top <Arrow direction="up" /></a>
      </footer>
    </section>
  )
}

export default function Home() {
  const active = useChapters()
  const motion = useMotion()
  return (
    <div className="experience" data-active={active} data-motion={motion.enabled}>
      <a className="skip" href="#home">Skip navigation</a>
      <Header active={active} motion={motion} />
      <main>
        <Intro animate={motion.enabled && active === 'home'} />
        <About />
        <Future />
      </main>
    </div>
  )
}
